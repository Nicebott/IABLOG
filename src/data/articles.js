export const categories = [
  { id: 'all', label: 'All', color: '#e85d26' },
  { id: 'machine-learning', label: 'Machine Learning', color: '#7c3aed' },
  { id: 'nlp', label: 'NLP', color: '#0891b2' },
  { id: 'computer-vision', label: 'Computer Vision', color: '#059669' },
  { id: 'robotics', label: 'Robotics', color: '#d97706' },
  { id: 'ethics', label: 'AI Ethics', color: '#dc2626' },
  { id: 'tools', label: 'Tools & Frameworks', color: '#6366f1' },
];

export const authors = [
  { id: 1, name: 'Mara Osei', role: 'ML Research Lead', avatar: 'https://i.pravatar.cc/150?img=47' },
  { id: 2, name: 'Jin Haruto', role: 'NLP Engineer', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 3, name: 'Priya Mehta', role: 'Computer Vision PhD', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 4, name: 'Leo Santos', role: 'AI Ethics Researcher', avatar: 'https://i.pravatar.cc/150?img=68' },
  { id: 5, name: 'Aiko Tanaka', role: 'Robotics Engineer', avatar: 'https://i.pravatar.cc/150?img=9' },
];

export const articles = [
  {
    id: 1,
    slug: 'transformers-explained-beyond-attention',
    title: 'Transformers Explained: Beyond Attention Mechanisms',
    excerpt: 'A deep dive into why transformer architectures have become the backbone of modern AI—and what comes after the attention revolution.',
    content: `
<h2>The Architecture That Changed Everything</h2>
<p>When Vaswani et al. published "Attention Is All You Need" in 2017, few could have predicted the tidal wave of change that would follow. Transformers didn't just improve language models—they fundamentally rewired how we think about sequence modeling, and eventually, intelligence itself.</p>

<blockquote>The attention mechanism is not just a computational trick. It's a philosophical statement about how information should flow in a model.</blockquote>

<h2>What Makes Attention So Powerful?</h2>
<p>At its core, self-attention allows each token in a sequence to "look at" every other token simultaneously, weighting their importance dynamically. Unlike RNNs that process tokens sequentially, transformers are inherently parallel—which is why GPUs love them.</p>
<p>The key equation is deceptively simple: <code>Attention(Q, K, V) = softmax(QK^T / √d_k) V</code>. Queries, keys, and values are linear projections of the input embeddings, and their interactions form the rich representations we've come to rely on.</p>

<h2>Multi-Head Attention: The Ensemble Approach</h2>
<p>Rather than computing a single attention function, transformers use multiple attention heads in parallel. Each head can specialize—some learn syntactic relationships, others semantic ones. This ensemble behavior emerges without any explicit supervision, which remains one of the most fascinating aspects of the architecture.</p>

<h2>Beyond Transformers: What's Next?</h2>
<p>State Space Models (SSMs) like Mamba have recently challenged transformer dominance, offering linear complexity for long sequences. Mixture-of-Experts (MoE) architectures are enabling trillion-parameter models that only activate a fraction of weights per forward pass. The field continues to evolve at a breathtaking pace.</p>

<ul>
  <li>State Space Models offer O(n) complexity</li>
  <li>MoE architectures improve efficiency at scale</li>
  <li>Hybrid architectures combine the best of both worlds</li>
</ul>

<p>Whatever comes next, the core insight of transformers—that flexible, data-driven routing of information beats rigid inductive biases—is likely here to stay.</p>
    `,
    cover: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
    category: 'machine-learning',
    tags: ['transformers', 'attention', 'deep-learning', 'architecture'],
    author: authors[0],
    date: '2024-11-18',
    readTime: 8,
    featured: true,
    views: 14200,
  },
  {
    id: 2,
    slug: 'llm-prompting-strategies-2024',
    title: 'Advanced Prompting Strategies That Actually Work',
    excerpt: 'From chain-of-thought to constitutional AI, here are the prompting techniques that consistently move the needle on LLM performance.',
    content: `
<h2>Why Prompting Is an Engineering Discipline</h2>
<p>Prompt engineering has matured from a curiosity into a serious discipline. The gap between a naive prompt and a carefully crafted one can mean the difference between a model that hallucinates 40% of the time and one that reliably performs at near-human accuracy on complex tasks.</p>

<h2>Chain-of-Thought: Show Your Work</h2>
<p>The single most impactful prompting technique discovered in recent years is chain-of-thought (CoT) prompting. Simply asking a model to "think step by step" before answering dramatically improves reasoning performance, particularly on math and logic problems.</p>
<p>Research from Google Brain showed that CoT prompting enabled PaLM to surpass fine-tuned models on GSM8K without any task-specific training. The intuition is compelling: intermediate reasoning steps give the model a "scratchpad" to work through complexity.</p>

<blockquote>A prompt is not a command. It's a context—and context shapes everything about how language models reason.</blockquote>

<h2>Least-to-Most Prompting</h2>
<p>Introduced as an extension of CoT, least-to-most prompting decomposes hard problems into easier subproblems, solving them sequentially. This mirrors how expert humans tackle complex challenges—not by attacking the whole problem at once, but by building up from tractable pieces.</p>

<h2>Constitutional AI Principles</h2>
<p>Anthropic's Constitutional AI approach represents a fascinating meta-level of prompting: instead of just prompting for answers, you provide principles that guide how the model self-critiques and revises its outputs. This reduces the burden on RLHF while achieving more robust alignment.</p>

<ul>
  <li>Few-shot examples dramatically shift model behavior</li>
  <li>System prompts are not just boilerplate—they're architecture</li>
  <li>Role assignment changes reasoning style measurably</li>
</ul>
    `,
    cover: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&q=80',
    category: 'nlp',
    tags: ['prompting', 'llm', 'chain-of-thought', 'nlp'],
    author: authors[1],
    date: '2024-11-12',
    readTime: 6,
    featured: true,
    views: 9800,
  },
  {
    id: 3,
    slug: 'vision-language-models-rise',
    title: 'The Rise of Vision-Language Models',
    excerpt: 'How multimodal AI is bridging the gap between pixels and words—and what it means for the future of perception.',
    content: `
<h2>Seeing and Saying</h2>
<p>The ability to understand images and language together has long been a benchmark for general intelligence. Vision-Language Models (VLMs) like GPT-4V, LLaVA, and Gemini have brought us closer to this goal than ever before, unlocking applications from medical imaging to autonomous navigation.</p>

<h2>CLIP and Contrastive Learning</h2>
<p>OpenAI's CLIP was a watershed moment. By training on 400 million image-text pairs from the internet using a contrastive objective, CLIP learned rich visual representations without any task-specific labels. The key insight: natural language supervision is abundant and flexible in ways that curated labels never could be.</p>

<blockquote>When a model can describe what it sees, and see what it's described, the boundary between perception and language begins to dissolve.</blockquote>

<h2>Instruction-Tuned Vision Models</h2>
<p>The next leap came from instruction tuning. Models like LLaVA and InstructBLIP showed that relatively small datasets of high-quality image-instruction pairs could dramatically improve a model's ability to follow complex visual queries—even for tasks never seen during training.</p>

<h2>Challenges Ahead</h2>
<p>Despite impressive benchmarks, VLMs still struggle with spatial reasoning, counting, and fine-grained attribute binding. These aren't just engineering challenges—they hint at deeper questions about how visual and linguistic representations are integrated in current architectures.</p>
    `,
    cover: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?w=1200&q=80',
    category: 'computer-vision',
    tags: ['vision', 'multimodal', 'clip', 'llava'],
    author: authors[2],
    date: '2024-11-05',
    readTime: 7,
    featured: false,
    views: 7100,
  },
  {
    id: 4,
    slug: 'ai-ethics-alignment-problem',
    title: 'The Alignment Problem Is Not What You Think',
    excerpt: 'Beyond doomsday scenarios, the real alignment challenge is subtle, pervasive, and already affecting millions of people today.',
    content: `
<h2>Alignment in the Present Tense</h2>
<p>Most discussions of AI alignment focus on hypothetical futures: superintelligent agents pursuing misspecified goals, paperclip maximizers, existential risk. But alignment failures are happening right now, at scale, in ways that don't make headlines.</p>

<blockquote>The most dangerous misalignment is not the dramatic kind. It's the subtle drift between what we measure and what we actually want.</blockquote>

<h2>Goodhart's Law in Machine Learning</h2>
<p>When a measure becomes a target, it ceases to be a good measure. Recommender systems optimized for engagement metrics often learn to maximize outrage. Content moderation systems optimized for precision often sacrifice recall in ways that harm marginalized communities disproportionately. These are alignment failures, even if no one calls them that.</p>

<h2>Value Pluralism and the Impossibility Problem</h2>
<p>Human values are not a unified target to be optimized. They're plural, contradictory, context-dependent, and contested. Asking "what does humanity value?" is not a question with a single answer—it's a political question masquerading as a technical one.</p>

<p>This is why purely technical approaches to alignment are necessarily incomplete. Constitutional approaches, participatory design, and deliberative processes aren't just nice-to-haves—they're load-bearing elements of any serious alignment strategy.</p>
    `,
    cover: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80',
    category: 'ethics',
    tags: ['alignment', 'ethics', 'safety', 'values'],
    author: authors[3],
    date: '2024-10-28',
    readTime: 9,
    featured: true,
    views: 11500,
  },
  {
    id: 5,
    slug: 'diffusion-models-deep-dive',
    title: 'Diffusion Models: The Math Behind the Magic',
    excerpt: 'A rigorous but accessible exploration of how diffusion models generate stunning images from pure noise.',
    content: `
<h2>From Noise to Image</h2>
<p>Diffusion models have produced some of the most visually striking AI-generated content the world has ever seen. But beneath Stable Diffusion's painterly outputs and DALL-E's photorealistic scenes lies a surprisingly elegant mathematical framework rooted in non-equilibrium thermodynamics.</p>

<h2>The Forward Process</h2>
<p>The core idea is disarmingly simple: gradually add Gaussian noise to an image over many timesteps until it becomes pure noise. This "forward process" is defined by a Markov chain where each step adds a small amount of noise: <code>q(x_t | x_{t-1}) = N(x_t; √(1-β_t)x_{t-1}, β_t I)</code>.</p>

<blockquote>The brilliance of diffusion models is that learning to reverse a destruction process teaches you how to create.</blockquote>

<h2>The Reverse Process</h2>
<p>The magic happens in learning to reverse this process. A neural network (typically a U-Net with attention) is trained to predict the noise added at each step, allowing us to iteratively denoise from pure Gaussian noise back to a clean image. The network is conditioned on the timestep and optionally on text embeddings for guided generation.</p>
    `,
    cover: 'https://images.unsplash.com/photo-1685544490262-8b3b0c91c2cb?w=1200&q=80',
    category: 'machine-learning',
    tags: ['diffusion', 'generative-ai', 'stable-diffusion', 'math'],
    author: authors[0],
    date: '2024-10-20',
    readTime: 11,
    featured: false,
    views: 8300,
  },
  {
    id: 6,
    slug: 'pytorch-vs-jax-2024',
    title: 'PyTorch vs JAX in 2024: A Practitioner\'s Guide',
    excerpt: 'Both frameworks have matured dramatically. Here\'s how to choose—and when it actually matters.',
    content: `
<h2>The Two Poles of Deep Learning</h2>
<p>PyTorch and JAX represent two distinct philosophies in deep learning frameworks. PyTorch embraces Pythonic ergonomics and eager execution; JAX bets on functional purity and XLA compilation. In 2024, both have closed many of the gaps that once made the choice obvious.</p>

<h2>When PyTorch Wins</h2>
<p>For most practitioners building production systems, PyTorch remains the default choice. The ecosystem is unmatched—from HuggingFace transformers to torchvision to the vast library of pretrained models. Lightning, torchserve, and ONNX export smooth out the path from research to production.</p>

<blockquote>PyTorch is the lingua franca of ML research. JAX is the language you choose when you need to say something PyTorch can't.</blockquote>

<h2>When JAX Wins</h2>
<p>JAX shines when you need to push hardware efficiency to the limit. Its <code>jit</code>, <code>vmap</code>, and <code>pmap</code> transforms compose cleanly, making it natural to write code that scales from a single GPU to a thousand TPU chips. For custom optimizers, meta-learning algorithms, and research requiring fine-grained control over computation graphs, JAX's functional approach is genuinely superior.</p>

<ul>
  <li>JAX: research requiring maximum hardware efficiency</li>
  <li>PyTorch: production systems and NLP applications</li>
  <li>Both: viable for most computer vision tasks</li>
</ul>
    `,
    cover: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
    category: 'tools',
    tags: ['pytorch', 'jax', 'frameworks', 'deep-learning'],
    author: authors[1],
    date: '2024-10-14',
    readTime: 7,
    featured: false,
    views: 6200,
  },
  {
    id: 7,
    slug: 'embodied-ai-robotics-frontier',
    title: 'Embodied AI: When Language Models Learn to Move',
    excerpt: 'The fusion of large language models with physical robotic systems is opening a new frontier in AI—one where intelligence must be earned through interaction.',
    content: `
<h2>The Body Problem in AI</h2>
<p>For decades, AI progress was measured by disembodied tasks: chess, Go, language, image recognition. But intelligence in the physical world demands something different—the ability to act, fail, and learn from direct contact with a messy, unpredictable environment.</p>

<h2>Foundation Models for Robotics</h2>
<p>Projects like RT-2 from Google DeepMind have shown that vision-language models can be fine-tuned to control robot actions, enabling remarkable zero-shot generalization. When asked to "move the banana to the plate to the left of the apple," RT-2 could parse the spatial reasoning implied by the instruction without any specific training on that task.</p>

<blockquote>A robot that can read the world and reason about it with language is not just more capable—it's more aligned with human intentions by design.</blockquote>

<h2>The Data Bottleneck</h2>
<p>The biggest challenge in embodied AI is not architecture—it's data. Language models benefited from the internet's vast corpus of human text. Robots don't have an equivalent. Simulation, teleoperation, and carefully designed self-supervised objectives are the current approaches, each with significant limitations.</p>
    `,
    cover: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80',
    category: 'robotics',
    tags: ['robotics', 'embodied-ai', 'foundation-models', 'rt-2'],
    author: authors[4],
    date: '2024-10-07',
    readTime: 8,
    featured: false,
    views: 5400,
  },
  {
    id: 8,
    slug: 'rag-production-patterns',
    title: 'RAG in Production: Patterns and Pitfalls',
    excerpt: 'Retrieval-Augmented Generation sounds simple in demos. Here\'s what actually breaks in production and how to fix it.',
    content: `
<h2>The Seductive Simplicity of RAG</h2>
<p>Retrieval-Augmented Generation (RAG) demos beautifully. Chunk your documents, embed them, stick them in a vector database, and watch your LLM answer questions with apparent precision. Then you deploy it, and reality intervenes.</p>

<h2>Chunking Strategy Matters More Than You Think</h2>
<p>The most common RAG mistake is using fixed-size chunking. Context doesn't respect character counts—a paragraph split mid-sentence loses coherence that degrades retrieval and generation quality significantly. Semantic chunking, which breaks at meaningful boundaries, consistently outperforms naive approaches.</p>

<blockquote>In RAG, the retrieval step is where most quality is lost. The generation step just amplifies whatever the retrieval gets wrong.</blockquote>

<h2>Hybrid Search Is Not Optional</h2>
<p>Pure vector similarity search misses exact keyword matches. Pure BM25 misses semantic similarity. Hybrid search—combining both with reciprocal rank fusion—is table stakes for production RAG systems. The performance gap over pure vector search is consistently 10-30% on standard benchmarks.</p>

<ul>
  <li>Reranking with a cross-encoder dramatically improves precision</li>
  <li>Query expansion catches paraphrase mismatches</li>
  <li>Metadata filtering reduces retrieval scope for known-context queries</li>
</ul>
    `,
    cover: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80',
    category: 'tools',
    tags: ['rag', 'production', 'vector-db', 'llm'],
    author: authors[0],
    date: '2024-09-30',
    readTime: 10,
    featured: false,
    views: 12100,
  },
];

export function getArticleBySlug(slug) {
  return articles.find(a => a.slug === slug);
}

export function getArticlesByCategory(categoryId) {
  if (categoryId === 'all') return articles;
  return articles.filter(a => a.category === categoryId);
}

export function getRelatedArticles(article, limit = 3) {
  return articles
    .filter(a => a.id !== article.id && (a.category === article.category || a.tags.some(t => article.tags.includes(t))))
    .slice(0, limit);
}

export function getFeaturedArticles() {
  return articles.filter(a => a.featured);
}

export function searchArticles(query) {
  const q = query.toLowerCase();
  return articles.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.excerpt.toLowerCase().includes(q) ||
    a.tags.some(t => t.includes(q)) ||
    a.category.includes(q)
  );
}

export function getCategoryMeta(id) {
  return categories.find(c => c.id === id);
}
