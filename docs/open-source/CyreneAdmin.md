---
title: CyreneAdmin
description: 一个现代化的后台管理系统，支持 Spring Boot 和 Solon 双框架
---

# 🚀 CyreneAdmin

> 一个现代化的后台管理系统，提供双框架支持（Spring Boot 和 Solon），集成完善的权限管理、用户管理、菜单管理、操作日志等核心功能

<div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
  <a href="https://github.com/CoCoTeaNet/CyreneAdmin" target="_blank">
    <img src="https://img.shields.io/github/stars/CoCoTeaNet/CyreneAdmin?style=social" alt="stars">
  </a>
  <a href="https://github.com/CoCoTeaNet/CyreneAdmin/blob/main/LICENSE" target="_blank">
    <img src="https://img.shields.io/github/license/CoCoTeaNet/CyreneAdmin" alt="license">
  </a>
  <img src="https://img.shields.io/badge/Java-17-blue" alt="Java">
  <img src="https://img.shields.io/badge/Vue-3-4FC08D" alt="Vue3">
</div>

## 📖 项目简介

CyreneAdmin 是一个现代化的后台管理系统，采用前后端分离架构。后端同时支持 Spring Boot 和 Solon 两种框架，前端基于 Vue3 + Element Plus，满足不同团队的需求。

## ✨ 功能特性

- **🔧 双框架支持**：同时支持 Spring Boot 和 Solon 框架
- **👤 RBAC 权限控制**：基于角色的访问控制，灵活配置菜单和按钮权限
- **📝 操作日志**：记录用户操作行为
- **🔐 安全认证**：集成 Sa-Token 权限认证框架
- **🛠️ 代码规范**：遵循主流编码规范，易于维护和扩展

## 🛠️ 技术栈

### 后端

| 技术 | 说明 | 版本 |
|------|------|------|
| Java | 编程语言 | 17+ |
| Spring Boot | 应用框架 | 3.5.8 |
| Solon | 轻量级应用框架 | 3.7.2 |
| SQLToy | ORM 框架 | 5.6.56 |
| Sa-Token | 权限认证框架 | 1.44.0 |
| MySQL | 关系型数据库 | 8.x |

### 前端

| 技术 | 说明 | 版本 |
|------|------|------|
| Vue | 前端框架 | 3.5.13 |
| Element Plus | UI 组件库 | 2.6.3 |
| Vue Router | 路由管理 | 4.x |
| Pinia | 状态管理 | 2.x |

## 📦 Docker 快速部署

```bash
docker pull cocoteanet/cyrene-admin:latest
```

默认账户：`admin / 123456`

## 🔗 相关链接

- [GitHub 仓库](https://github.com/CoCoTeaNet/CyreneAdmin)