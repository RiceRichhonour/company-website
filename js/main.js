// 返回顶部功能
const backTopBtn = document.querySelector('.back-top-btn');
const backTopLink = document.querySelector('.back-top');

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 监听滚动事件，显示/隐藏返回顶部按钮
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backTopBtn.classList.add('visible');
    } else {
        backTopBtn.classList.remove('visible');
    }
});

// 点击返回顶部按钮
backTopBtn.addEventListener('click', scrollToTop);
backTopLink.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToTop();
});

// 搜索功能
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-input');

searchBtn.addEventListener('click', () => {
    const keyword = searchInput.value.trim();
    if (keyword) {
        alert('搜索功能开发中，关键词：' + keyword);
        // 这里可以接入实际的搜索功能
    } else {
        alert('请输入搜索关键词');
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// 在线咨询功能
const onlineConsultBtns = document.querySelectorAll('.online-consult');

onlineConsultBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        // 合从客服代码集成后，这里会打开客服对话框
        // 目前使用示例提示
        if (typeof chatke !== 'undefined' && chatke.open) {
            chatke.open();
        } else {
            alert('客服功能正在配置中，请联系电话：400-873-6036');
        }
    });
});

// 期刊卡片点击事件
const journalCards = document.querySelectorAll('.journal-card');

journalCards.forEach(card => {
    card.addEventListener('click', () => {
        const journalName = card.querySelector('.journal-name').textContent;
        alert('您选择了：' + journalName + '\n详情页面开发中...');
    });
});

// 期刊列表链接点击事件
const journalLinks = document.querySelectorAll('.journal-list li a, .ranking-link');

journalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const journalName = link.textContent;
        alert('您选择了：' + journalName + '\n详情页面开发中...');
    });
});

// 导航菜单当前页面高亮
const currentPage = window.location.pathname;
const navLinks = document.querySelectorAll('.nav-menu li a');

navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (currentPage === href || (currentPage === '/' && href === '/')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// 页面加载动画
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
