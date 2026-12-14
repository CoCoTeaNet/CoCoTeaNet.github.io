import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "./docs",
  title: "CoCoTea事件簿",
  description: "博客，用于日常记录",
  // 中文站点
  lang: "zh-CN",

  // 启用干净美观的 URL
  cleanUrls: true,

  // 默认夜间模式（用户仍可手动切换）
  appearance: "dark",

  // 最后更新时间
  lastUpdated: false,

  // 站点正式域名，用于生成 sitemap.xml
  sitemap: {
    hostname: 'https://live1024.cn'
  },

  themeConfig: {
    logo: '/logo.svg',

    // 搜索功能
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文章',
            buttonAriaLabel: '搜索文章'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除搜索条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '🏠 HOME', link: '/' },
      { text: '📝 日常记录', link: '/records/index' },
      { text: '💡 经验分享', link: '/shares/index' },
      { text: '⭐ 我的开源', link: '/open-source/index' },
    ],

    sidebar: [
      {
        text: '📝 日常记录',
        collapsed: false,
        items: [
          { text: 'Java无法获取真实IP', link: '/records/Java无法获取真实IP' },
          { text: 'MyBatits踩坑之类型转换异常', link: '/records/MyBatits踩坑之类型转换异常' },
          { text: '在LambdaQueryWrapper中遇到一个有意思的问题', link: '/records/在LambdaQueryWrapper中遇到一个有意思的问题' },
        ]
      },
      {
        text: '💡 经验分享',
        collapsed: false,
        items: [
          { text: 'SpringBoot3 → Solon2 改造', link: '/shares/分享经验之SpringBoot3项目改造到Solon2项目' },
          { text: 'Solon 原生打包 - AOT技术', link: '/shares/solon项目原生打包_solon-aot' },
          { text: 'DBeaver 如何配置外部 SQL 格式化程序', link: '/shares/dbeaver如何配置外部SQL格式化程序' },
        ]
      },
      {
        text: '⭐ 我的开源',
        collapsed: false,
        items: [
          {
            text: '目录', link: '/open-source/index',
            items: [
              { text: 'ElysianAnime', link: '/open-source/ElysianAnime' },
              { text: 'CyreneAdmin', link: '/open-source/CyreneAdmin' },
            ]
          },
        ]
      },
    ],

    // 返回顶部
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/CoCoTeaNet' }
    ],

    footer: {
      message: '<a href="https://beian.miit.gov.cn">粤ICP备2020085895号-2</a>',
      copyright: 'Copyright © 2024-present CoCoTea'
    }
  }

})
