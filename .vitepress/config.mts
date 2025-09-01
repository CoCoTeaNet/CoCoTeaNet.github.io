import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "./docs",
  title: "Log4CoCoTea",
  description: "博客，用于日常记录",
  themeConfig: {
    logo: './public/logo.svg',

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'HOME', link: '/' },
      { text: '日常记录', link: '/records/Java无法获取真实IP' },
      { text: '经验分享', link: '/shares/index' },
      { text: '我的开源', link: '/open-source/index' },
    ],

    sidebar: [
      {
        text: '日常记录',
        items: [
          { text: 'Java无法获取真实IP', link: '/records/Java无法获取真实IP' },
          { text: 'MyBatits踩坑之类型转换异常', link: '/records/MyBatits踩坑之类型转换异常' },
          { text: '在LambdaQueryWrapper中遇到一个有意思的问题', link: '/records/在LambdaQueryWrapper中遇到一个有意思的问题' },
        ]
      },
      {
        text: '经验分享',
        items: [
          { text: '「分享经验」SpringBoot3项目改造到Solon2项目', link: '/shares/分享经验之SpringBoot3项目改造到Solon2项目' },
          { text: '「分享经验」solon项目原生打包-AOT技术', link: '/shares/solon项目原生打包_solon-aot' },
        ]
      },
      {
        text: '我的开源',
        items: [
          { 
            text: '目录', link: '/open-source/index',
            items: [
              { text: 'SraAdmin', link: '/open-source/SraAdmin' },
              { text: 'SraAdmin-Solon', link: '/open-source/SraAdmin-Solon' },
              { text: 'ElysianAnime', link: '/open-source/ElysianAnime' },
              { text: 'ElysianAnime-Viewer', link: '/open-source/ElysianAnime-Viewer' },
            ] 
          },
        ]
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/CoCoTeaNet' }
    ],

    footer: {
      message: '<a href="https://beian.miit.gov.cn">粤ICP备2020085895号-2</a>',
      copyright: 'Copyright © 2024-present CoCoTea'
    }
  }
  
})
