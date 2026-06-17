import COS from 'cos-nodejs-sdk-v5';
import { execSync } from 'child_process';
import { readdirSync, statSync, readFileSync, existsSync, createReadStream } from 'fs';
import { join, relative, posix } from 'path';

// ============ 加载 .env 文件 ============
const envPath = join(import.meta.dirname, '.env');
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq > 0) process.env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1);
  }
}

// ============ 配置区域（也可通过环境变量设置） ============
const config = {
  SecretId:  process.env.COS_SECRET_ID  || 'your-secret-id',
  SecretKey: process.env.COS_SECRET_KEY || 'your-secret-key',
  Bucket:    process.env.COS_BUCKET     || 'your-bucket-name',
  Region:    process.env.COS_REGION     || 'ap-guangzhou',
  /** COS 上的存储路径前缀，留空则上传到根目录 */
  Prefix:    process.env.COS_PREFIX     || '',
};

// 本地构建产物目录
const distDir = join(import.meta.dirname, '.vitepress', 'dist');

// 需要设置 Cache-Control 的资源扩展名
const CACHE_ASSETS = new Set([
  '.js', '.css', '.png', '.jpg', '.jpeg', '.gif',
  '.svg', '.ico', '.woff', '.woff2', '.ttf', '.eot',
]);

// ============ 构建 ============
console.log('📦 正在构建 VitePress ...');
execSync('npx vitepress build', { stdio: 'inherit' });
console.log('✅ 构建完成\n');

// ============ 初始化 COS ============
const cos = new COS({ SecretId: config.SecretId, SecretKey: config.SecretKey });

/** 递归收集所有文件 */
function collectFiles(dir, base = dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      files.push(...collectFiles(full, base));
    } else {
      files.push({ localPath: full, key: relative(base, full) });
    }
  }
  return files;
}

/** 上传单个文件 */
function uploadFile(localPath, key) {
  return new Promise((resolve, reject) => {
    const ext = key.substring(key.lastIndexOf('.'));
    const headers = {};
    if (CACHE_ASSETS.has(ext)) {
      headers['Cache-Control'] = 'public, max-age=31536000, immutable';
    } else {
      headers['Cache-Control'] = 'public, max-age=604800';
    }

    cos.putObject(
      {
        Bucket: config.Bucket,
        Region: config.Region,
        Key: config.Prefix ? posix.join(config.Prefix, key) : key,
        Body: createReadStream(localPath),
        Headers: headers,
      },
      (err, data) => (err ? reject(err) : resolve(data)),
    );
  });
}

// ============ 上传 ============
const files = collectFiles(distDir);
console.log(`🚀 开始上传 ${files.length} 个文件到 COS ...\n`);

let ok = 0;
let fail = 0;

for (const file of files) {
  try {
    await uploadFile(file.localPath, file.key);
    ok++;
    process.stdout.write(`\r  [${ok + fail}/${files.length}] 上传中...`);
  } catch (e) {
    fail++;
    console.error(`\n  ❌ 失败: ${file.key} -> ${e.message}`);
  }
}

console.log(`\n\n🎉 上传完成！成功: ${ok}  失败: ${fail}`);
