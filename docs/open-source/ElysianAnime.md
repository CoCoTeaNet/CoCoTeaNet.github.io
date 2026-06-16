---
title: ElysianAnime
description: 一个专注动漫番剧管理的私人媒体服务器
---

# 🌸 ElysianAnime

> 一个专注动漫番剧管理的私人媒体服务器 —— RSS 订阅 · 自动下载 · 智能追番 · 私有化部署

<div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
  <a href="https://github.com/CoCoTeaNet/ElysianAnime" target="_blank">
    <img src="https://img.shields.io/github/stars/CoCoTeaNet/ElysianAnime?style=social" alt="stars">
  </a>
  <a href="https://github.com/CoCoTeaNet/ElysianAnime/blob/main/LICENSE" target="_blank">
    <img src="https://img.shields.io/github/license/CoCoTeaNet/ElysianAnime" alt="license">
  </a>
  <img src="https://img.shields.io/badge/Java-17-blue" alt="Java">
  <img src="https://img.shields.io/badge/Vue-3-4FC08D" alt="Vue3">
</div>

## 📖 项目简介

ElysianAnime 是一个运行在本地环境的番剧媒体库工具。它主要用于解决 RSS 订阅、自动下载以及本地媒体文件的整理展示问题，辅助用户更方便地管理 NAS 中的动漫资源。

## ✨ 功能特性

- **📡 RSS 订阅管理**：支持解析 RSS 源，根据设定规则筛选并匹配番剧资源
- **🔗 下载器对接**：对接 qBittorrent，将匹配到的资源自动推送至下载队列
- **🖥️ Web 可视化**：提供基于 Web 的管理后台，以海报墙形式展示已订阅或入库的媒体信息
- **🏠 本地部署**：适合部署在 NAS 或个人服务器上，通过 Docker 或源码运行
- **🧩 客户端支持**：可配合配套的桌面端播放器使用，支持调用本地播放器打开资源

## 🛠️ 技术栈

| 分类 | 技术 |
|------|------|
| 后端 | Java 17 (Spring Boot) |
| 前端 | Vue 3 + TypeScript |
| 数据库 | MySQL 8.0+ |
| 缓存 | Redis |

## 🔗 相关链接

- [GitHub 仓库](https://github.com/CoCoTeaNet/ElysianAnime)
