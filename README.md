# 王小旺设计工作室官网

基于 React + Vite + Tailwind CSS 构建的现代化设计咨询公司官网，包含能源行业专属专区。

## 功能特点

- 🎨 **现代化设计**：简洁专业的设计风格，符合设计咨询公司定位
- 📱 **响应式布局**：完美适配桌面端、平板、移动端
- ⚡ **快速开发**：基于 Vite 构建，开发体验流畅
- 🎯 **完整结构**：包含首页、关于我们、核心服务、能源专区、联系我们完整页面
- 🔋 **能源专区**：独立的能源行业解决方案专区，突出重点业务方向

## 页面结构

- `/` - 首页：展示工作室简介、核心业务、核心优势，突出能源专区
- `/about` - 关于我们：工作室简介、创始人介绍、团队配置
- `/services` - 核心服务：四大核心业务体系、服务流程、报价参考
- `/energy` - 能源专区：能源行业专属解决方案，包含四大业务场景和实战案例
- `/contact` - 联系我们：联系信息、合作流程说明

## 安装运行

```bash
# 进入项目目录
cd design-studio-website

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 技术栈

- React 18
- Vite
- Tailwind CSS
- React Router DOM

## 内容来源

官网内容基于：
1. 原百度云设官网（https://yunshe.baidu.com/）
2. 王小旺设计工作室通用版介绍文档
3. 能源方向专属介绍文档

## 自定义修改

1. **联系信息**：在 `src/pages/Contact.jsx` 中修改联系人、电话、邮箱、地址
2. **配色方案**：在 `tailwind.config.js` 中修改 primary、secondary 等颜色
3. **图片资源**：可以在 `src/assets` 目录添加图片，并在页面中引用

## 部署

构建后将 `dist` 目录部署到任何静态网站托管服务即可（如 Vercel、Netlify、GitHub Pages、阿里云 OSS 等）。
