// 参与者计数动画
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// 页面加载时启动计数动画
window.addEventListener('load', () => {
    const participantsElement = document.getElementById('participants-count');
    animateCounter(participantsElement, 500);
});

// 平滑滚动到指定区域
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// 导航链接点击事件
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// 主题详情数据
const topicDetails = {
    ml: {
        title: '机器学习应用',
        description: `
            <p><strong>学习内容：</strong></p>
            <ul>
                <li>监督学习与无监督学习的实际应用</li>
                <li>预测模型构建与优化</li>
                <li>推荐系统设计与实现</li>
                <li>异常检测与风险预警</li>
                <li>实战案例：客户流失预测、销售预测</li>
            </ul>
            <p><strong>适用场景：</strong>零售、金融、制造业等</p>
        `
    },
    nlp: {
        title: '自然语言处理',
        description: `
            <p><strong>学习内容：</strong></p>
            <ul>
                <li>智能客服与聊天机器人</li>
                <li>文本分析与情感识别</li>
                <li>文档自动分类与摘要</li>
                <li>多语言翻译系统</li>
                <li>实战案例：客户反馈分析、智能问答系统</li>
            </ul>
            <p><strong>适用场景：</strong>客服、内容管理、市场研究</p>
        `
    },
    cv: {
        title: '计算机视觉',
        description: `
            <p><strong>学习内容：</strong></p>
            <ul>
                <li>图像识别与分类技术</li>
                <li>物体检测与追踪</li>
                <li>人脸识别与生物识别</li>
                <li>质量检测与缺陷识别</li>
                <li>实战案例：智能监控、产品质检</li>
            </ul>
            <p><strong>适用场景：</strong>制造业、安防、零售</p>
        `
    },
    automation: {
        title: '智能自动化',
        description: `
            <p><strong>学习内容：</strong></p>
            <ul>
                <li>RPA 与 AI 的结合</li>
                <li>流程智能化改造</li>
                <li>决策自动化系统</li>
                <li>智能工作流设计</li>
                <li>实战案例：财务自动化、HR 流程优化</li>
            </ul>
            <p><strong>适用场景：</strong>企业运营、财务、人力资源</p>
        `
    },
    ethics: {
        title: 'AI 伦理与治理',
        description: `
            <p><strong>学习内容：</strong></p>
            <ul>
                <li>AI 伦理原则与框架</li>
                <li>算法偏见识别与消除</li>
                <li>数据隐私与安全</li>
                <li>AI 治理体系建设</li>
                <li>合规性与风险管理</li>
            </ul>
            <p><strong>适用场景：</strong>所有 AI 应用场景</p>
        `
    },
    roi: {
        title: 'ROI 与价值评估',
        description: `
            <p><strong>学习内容：</strong></p>
            <ul>
                <li>AI 项目投资回报计算</li>
                <li>价值评估框架与方法</li>
                <li>成本效益分析</li>
                <li>KPI 设计与追踪</li>
                <li>实战案例：AI 项目商业论证</li>
            </ul>
            <p><strong>适用场景：</strong>项目管理、战略规划</p>
        `
    }
};

// 显示主题详情模态框
function showTopicDetails(topicId) {
    const modal = document.getElementById('topic-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    
    const topic = topicDetails[topicId];
    if (topic) {
        modalTitle.textContent = topic.title;
        modalDescription.innerHTML = topic.description;
        modal.style.display = 'block';
        
        // 添加动画效果
        setTimeout(() => {
            modal.querySelector('.modal-content').style.animation = 'slideIn 0.3s';
        }, 10);
    }
}

// 关闭模态框
function closeModal() {
    const modal = document.getElementById('topic-modal');
    modal.style.display = 'none';
}

// 点击模态框外部关闭
window.addEventListener('click', (e) => {
    const modal = document.getElementById('topic-modal');
    if (e.target === modal) {
        closeModal();
    }
});

// 表单提交处理
document.getElementById('registration-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // 获取表单数据
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        company: document.getElementById('company').value,
        role: document.getElementById('role').value,
        experience: document.getElementById('experience').value,
        interests: document.getElementById('interests').value
    };
    
    // 模拟提交（实际应用中应该发送到服务器）
    console.log('提交的表单数据：', formData);
    
    // 显示成功消息
    showSuccessMessage();
    
    // 重置表单
    e.target.reset();
    
    // 更新参与者计数
    updateParticipantCount();
});

// 显示成功消息
function showSuccessMessage() {
    const successMessage = document.getElementById('success-message');
    successMessage.style.display = 'block';
    
    setTimeout(() => {
        successMessage.style.animation = 'slideInRight 0.5s';
    }, 10);
    
    // 3秒后自动隐藏
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}

// 更新参与者计数
function updateParticipantCount() {
    const participantsElement = document.getElementById('participants-count');
    const currentCount = parseInt(participantsElement.textContent);
    const newCount = currentCount + 1;
    
    // 动画更新数字
    let count = currentCount;
    const interval = setInterval(() => {
        count++;
        participantsElement.textContent = count + '+';
        if (count >= newCount) {
            clearInterval(interval);
        }
    }, 50);
}

// 主题卡片悬停效果
document.querySelectorAll('.topic-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 滚动动画观察器
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察所有需要动画的元素
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.topic-card, .stat-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// 键盘快捷键支持
document.addEventListener('keydown', (e) => {
    // ESC 键关闭模态框
    if (e.key === 'Escape') {
        closeModal();
    }
});

// 表单验证增强
const emailInput = document.getElementById('email');
emailInput.addEventListener('blur', () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value && !emailPattern.test(emailInput.value)) {
        emailInput.style.borderColor = '#ef4444';
    } else {
        emailInput.style.borderColor = '#e2e8f0';
    }
});

// 添加加载动画
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});
