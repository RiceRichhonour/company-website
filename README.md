# 期刊网 - 企业官网

这是一个模仿期刊网风格的企业官网项目，使用纯静态 HTML/CSS/JS 开发。

## 项目结构

```
company-website/
├── index.html          # 主页面
├── css/
│   └── style.css      # 样式文件
├── js/
│   └── main.js        # JavaScript 文件
├── images/            # 图片目录
├── vercel.json        # Vercel 配置文件
└── README.md          # 说明文档
```

## 本地预览

直接在浏览器中打开 `index.html` 文件即可预览。

或者使用简单的 HTTP 服务器：

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js (需要安装 http-server)
npx http-server
```

然后在浏览器访问 `http://localhost:8000`

## 部署到 Vercel

### 方法一：通过 Vercel CLI

1. 安装 Vercel CLI
```bash
npm install -g vercel
```

2. 在项目目录下运行
```bash
vercel
```

3. 按照提示完成部署

### 方法二：通过 GitHub + Vercel

1. 将项目推送到 GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <你的仓库地址>
git push -u origin main
```

2. 访问 [vercel.com](https://vercel.com)
3. 使用 GitHub 账号登录
4. 点击 "New Project"
5. 选择你的 GitHub 仓库
6. 点击 "Deploy"

部署完成后，你会获得一个 `*.vercel.app` 的免费域名。

## 集成合从客服

### 步骤

1. 访问 [合从客服官网](https://www.chatke.cn/) 注册账号

2. 登录后，进入「获取代码」页面

3. 复制合从客服提供的 JavaScript 代码，类似于：
```html
<script>
  (function(w, d, s, n) {
    w._chatke = w._chatke || {};
    w._chatke[n] = w._chatke[n] || {};
    w._chatke[n].config = {
      id: 'YOUR_CHAT_ID',  // 替换为你的客服ID
    };
    var js = d.createElement(s);
    js.src = 'https://cdn.chatke.cn/chatke.js';
    var fjs = d.getElementsByTagName(s)[0];
    fjs.parentNode.insertBefore(js, fjs);
  })(window, document, 'script', 'default');
</script>
```

4. 将代码添加到 `index.html` 文件的 `</body>` 标签之前

5. 保存文件，重新部署

### 修改在线咨询按钮

修改 `js/main.js` 中的在线咨询功能：

```javascript
// 在线咨询功能
const onlineConsultBtns = document.querySelectorAll('.online-consult');

onlineConsultBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        // 调用合从客服 API
        if (window._chatke && window._chatke.default) {
            window._chatke.default.open();
        }
    });
});
```

## 自定义内容

### 修改公司信息

1. 修改 `index.html` 中的标题、公司名称等
2. 修改 `css/style.css` 中的颜色、字体等样式
3. 替换 `images/` 目录下的图片

### 添加更多页面

1. 在项目根目录创建新的 HTML 文件
2. 在导航菜单中添加对应的链接
3. 确保所有页面使用相同的样式文件

## 注意事项

- 这是一个静态网站，不需要后端服务器
- 所有功能都在前端实现
- 合从客服使用第三方服务，无需自己搭建客服系统
- Vercel 免费版有足够的额度使用

## 技术栈

- HTML5
- CSS3
- 原生 JavaScript
- Vercel 托管
- 合从客服

## 许可证

MIT
