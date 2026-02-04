// AI News Hub - 数据与渲染

const newsData = [
    {
        id: 1,
        title: "OpenAI 发布 GPT-5 预览版，性能提升 40%",
        summary: "新一代大语言模型在多模态理解和推理能力上实现重大突破，支持更长的上下文窗口。",
        url: "https://openai.com",
        category: "models",
        categoryLabel: "模型",
        source: "OpenAI Blog",
        date: "2026-02-04",
        tags: ["LLM", "GPT", "多模态"]
    },
    {
        id: 2,
        title: "Meta 开源 Llama 4：最强开源大模型",
        summary: "Meta 发布 Llama 4 系列模型，在多项基准测试中超越 GPT-4，完全开源可商用。",
        url: "https://ai.meta.com",
        category: "models",
        categoryLabel: "模型",
        source: "Meta AI",
        date: "2026-02-04",
        tags: ["开源", "Llama", "Meta"]
    },
    {
        id: 3,
        title: "Claude 3.5 新增代码解释器功能",
        summary: "Anthropic 为 Claude 添加代码执行能力，可以直接运行 Python 代码并分析数据。",
        url: "https://anthropic.com",
        category: "tools",
        categoryLabel: "工具",
        source: "Anthropic",
        date: "2026-02-04",
        tags: ["Claude", "编程", "数据分析"]
    },
    {
        id: 4,
        title: "Hugging Face 推出零代码模型训练平台",
        summary: "新平台让非技术人员也能轻松训练和部署自定义 AI 模型，大幅降低 AI 应用门槛。",
        url: "https://huggingface.co",
        category: "tools",
        categoryLabel: "工具",
        source: "HF Blog",
        date: "2026-02-04",
        tags: ["HuggingFace", "无代码", "训练"]
    },
    {
        id: 5,
        title: "Google DeepMind 突破：AI 发现新的数学定理",
        summary: "AlphaGeometry 2 在复杂几何问题中发现人类未知的定理，展现 AI 的数学推理能力。",
        url: "https://deepmind.google",
        category: "research",
        categoryLabel: "研究",
        source: "DeepMind",
        date: "2026-02-04",
        tags: ["数学", "DeepMind", "定理证明"]
    },
    {
        id: 6,
        title: "AI 蛋白质设计新工具开源：ProteinGPT",
        summary: "基于 GPT 架构的蛋白质设计模型开源，可预测蛋白质结构和设计新酶。",
        url: "https://github.com",
        category: "opensource",
        categoryLabel: "开源",
        source: "GitHub",
        date: "2026-02-04",
        tags: ["生物", "蛋白质", "开源"]
    },
    {
        id: 7,
        title: "MIT 研究：AI 辅助编程效率提升 55%",
        summary: "最新研究表明，使用 AI 编程助手的开发者完成任务的速度提升超过一半。",
        url: "https://mit.edu",
        category: "industry",
        categoryLabel: "行业",
        source: "MIT News",
        date: "2026-02-04",
        tags: ["研究", "效率", "编程"]
    },
    {
        id: 8,
        title: "Stable Diffusion 3.5 发布：图像质量大幅提升",
        summary: "新版本在文字渲染和人物细节方面显著改进，支持更高分辨率生成。",
        url: "https://stability.ai",
        category: "models",
        categoryLabel: "模型",
        source: "Stability AI",
        date: "2026-02-04",
        tags: ["图像生成", "StableDiffusion", "AIGC"]
    }
];

const projectsData = [
    {
        name: "LangChain",
        description: "构建 LLM 应用的 Python 框架，支持多种模型和工具链集成",
        stars: "89.2k",
        language: "Python",
        url: "https://github.com/langchain-ai/langchain"
    },
    {
        name: "Stable Diffusion WebUI",
        description: "基于 Gradio 的 Stable Diffusion 图形界面，功能丰富易用",
        stars: "132k",
        language: "Python",
        url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui"
    },
    {
        name: "Ollama",
        description: "本地运行大语言模型，一键部署 Llama、Mistral 等模型",
        stars: "98.5k",
        language: "Go",
        url: "https://github.com/ollama/ollama"
    },
    {
        name: "OpenCode",
        description: "开源 AI 编程助手，支持多种模型和 IDE 集成",
        stars: "25.3k",
        language: "TypeScript",
        url: "https://github.com/sst/opencode"
    },
    {
        name: "ComfyUI",
        description: " Stable Diffusion 节点式图形界面，灵活的工作流设计",
        stars: "58.7k",
        language: "Python",
        url: "https://github.com/comfyanonymous/ComfyUI"
    }
];

// 渲染新闻卡片
function renderNews(category = 'all') {
    const newsGrid = document.getElementById('newsGrid');
    const filteredNews = category === 'all' 
        ? newsData 
        : newsData.filter(item => item.category === category);
    
    newsGrid.innerHTML = filteredNews.map(item => `
        <article class="news-card">
            <div class="news-card-header"></div>
            <div class="news-card-body">
                <span class="news-category ${item.category}">${item.categoryLabel}</span>
                <h3 class="news-title">${item.title}</h3>
                <p class="news-summary">${item.summary}</p>
                <div class="news-tags">
                    ${item.tags.map(tag => `<span class="news-tag">${tag}</span>`).join('')}
                </div>
                <div class="news-footer">
                    <span class="news-source">${item.source}</span>
                    <a href="${item.url}" target="_blank" rel="noopener" class="news-link">
                        阅读更多 →
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}

// 渲染项目卡片
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projectsGrid.innerHTML = projectsData.map(project => `
        <div class="project-card">
            <div class="project-header">
                <div class="project-icon">📦</div>
                <div>
                    <div class="project-name">${project.name}</div>
                </div>
            </div>
            <p class="project-desc">${project.description}</p>
            <div class="project-stats">
                <span class="project-stat">⭐ ${project.stars}</span>
                <span class="project-stat">🔵 ${project.language}</span>
            </div>
        </div>
    `).join('');
}

// 筛选按钮事件
function initFilterButtons() {
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderNews(btn.dataset.category);
        });
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderNews();
    renderProjects();
    initFilterButtons();
});
