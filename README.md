# 🌟 AI News Hub

> 一个精美的 AI 资讯聚合展示网站，每日自动更新最新 AI 技术动态

[![Vercel](https://img.shields.io/badge/Vercel-Deployed-success?style=flat&logo=vercel)](https://ai-news-static.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Open%20Source-blue?style=flat&logo=github)](https://github.com/freestylefly/ai-news-static)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 🚀 在线预览

### 🔗 **https://ai-news-static.vercel.app**

![Website Preview](https://img.shields.io/badge/🌐-Visit%20Now-brightgreen?style=for-the-badge)

---

## ✨ 特性

### 🎨 精美设计
- **现代化深色主题** - 紫色渐变配色，护眼舒适
- **玻璃拟态卡片** - 毛玻璃效果，视觉层次丰富
- **流畅动画** - 悬停、滚动动效，交互体验佳
- **完全响应式** - 完美适配手机、平板、桌面

### 📰 资讯功能
- 🔍 **分类筛选** - 模型/工具/研究/开源/行业
- 🏷️ **标签系统** - 快速识别内容主题
- 🔗 **直达原文** - 一键跳转资讯来源
- 📊 **数据统计** - 今日资讯、GitHub 项目数量

### 💡 项目推荐
- ⭐ **热门项目** -  curated 优质 AI 开源项目
- 📈 **Star 统计** - 实时展示项目热度
- 🔧 **技术栈** - 了解项目使用的技术

---

## 🛠️ 技术栈

| 技术 | 说明 |
|------|------|
| **HTML5** | 语义化结构，SEO 友好 |
| **CSS3** | Grid/Flexbox 布局，CSS 变量 |
| **JavaScript** | 原生 ES6+，无框架依赖 |
| **Vercel** | 全球 CDN 加速部署 |

---

## 📁 项目结构

```
ai-news-static/
├── index.html          # 主页面
├── style.css           # 样式表（深色主题）
├── app.js              # 交互逻辑
└── README.md           # 项目说明
```

---

## 🚀 快速开始

### 本地开发

```bash
# 克隆仓库
git clone https://github.com/freestylefly/ai-news-static.git

# 进入目录
cd ai-news-static

# 启动本地服务器（任选一种）
# Python 3
python -m http.server 8080

# Node.js
npx serve

# 或者直接打开 index.html
```

访问 http://localhost:8080 查看效果

---

## 🔄 自动更新流程

本项目与 **OpenClaw AI Agent** 集成，实现自动化内容更新：

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   定时任务   │ -> │ 抓取 AI 资讯 │ -> │ 更新数据    │
│  (Daily 9AM)│    │  (4个来源)   │    │  (app.js)   │
└─────────────┘    └─────────────┘    └──────┬──────┘
                                              │
                                              ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   网站上线   │ <- │  Vercel     │ <- │  Git Push   │
│  (自动部署)  │    │  (自动构建)  │    │  (GitHub)   │
└─────────────┘    └─────────────┘    └─────────────┘
```

**数据来源：**
- [Hacker News](https://news.ycombinator.com/) - 热门技术讨论
- [Hugging Face Blog](https://huggingface.co/blog) - 模型和工具
- [HF Papers](https://huggingface.co/papers) - 学术论文
- [机器之心](https://www.jiqizhixin.com/) - 中文 AI 资讯

---

## 📝 更新日志

### 2026-02-04
- ✅ 初始版本发布
- ✅ 深色主题设计
- ✅ 响应式布局
- ✅ 分类筛选功能
- ✅ GitHub 项目推荐

---

## 🤝 参与贡献

欢迎提交 Issue 和 PR！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

---

## 🙏 致谢

- 设计灵感：[Tailwind CSS](https://tailwindcss.com)
- 图标：[Lucide Icons](https://lucide.dev)
- 字体：[Inter](https://rsms.me/inter/)
- 部署：[Vercel](https://vercel.com)

---

## 💬 联系

如有问题或建议，欢迎通过以下方式联系：

- GitHub Issues: [提交问题](https://github.com/freestylefly/ai-news-static/issues)
- Email: your-email@example.com

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/freestylefly">OpenClaw AI Agent</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/%E2%AD%90-Star%20on%20GitHub-blue?style=social" alt="Star on GitHub">
</p>
