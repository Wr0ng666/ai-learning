# AI Learning: From Mathematics to Large Language Models

An incremental, Chinese-language learning platform for **Machine Learning (ML), Data Science (DS), and Large Language Models (LLMs)**. It connects mathematical foundations with practical programming, numerical experiments, and modern AI engineering.

**[Open the learning website](https://wr0ng666.github.io/ai-learning/)**

## About the project

The goal is to develop a rigorous understanding of AI algorithms rather than simply learn to use existing libraries. Each lesson combines mathematical intuition, derivations, runnable Python examples, experiments, exercises, and references to official documentation and textbooks.

The curriculum is designed for learners with an undergraduate mathematics background who want to build practical AI skills from the ground up. Lessons are added incrementally, so the course can evolve without losing previous material.

## Curriculum

| Stage | Topics |
| --- | --- |
| Weeks 1–4 | Python, NumPy, vectorized computation |
| Weeks 5–8 | Linear algebra, probability, statistics, calculus, optimization |
| Weeks 9–14 | Classical machine learning, regression, classification, model evaluation |
| Weeks 15–18 | Data science, pandas, SQL, exploratory data analysis, A/B testing |
| Weeks 19–24 | Deep learning, PyTorch, automatic differentiation, training |
| Weeks 25–29 | Attention, Transformers, GPT, building a small language model |
| Weeks 30–33 | Hugging Face, SFT, LoRA/QLoRA, benchmarking |
| Weeks 34–36 | RAG, KV cache, inference optimization, integrated projects |

The roadmap is flexible: progress depends on understanding and practice rather than a strict calendar.

### Available lessons

| Day | Topic |
| --- | --- |
| 01 | Python Fundamentals and a First Prediction Model |
| 02 | Conditionals, Loops, and Lists |
| 03 | Dictionaries, Functions, and Data Processing |
| 04 | NumPy and Vectorized Computation |
| 05 | Linear Regression, Loss Functions, and Gradient Descent |
| 06 | Multivariate Linear Regression and Matrix Gradients |
| 07 | Training, Validation, Test Sets, and Overfitting |
| 08 | Feature Scaling, Hessians, Conditioning, and Data Leakage |
| 09 | Least Squares, Normal Equations, and Numerical Stability |
| 10 | Ridge Regression, L2 Regularization, and Ill-Conditioned Problems |

## Website features

- Responsive layout with chapter navigation and keyword search.
- Mathematical notation rendered with MathJax.
- Syntax-highlighted Python examples with copy controls.
- Interactive experiments illustrating optimization, learning rates, matrix gradients, and regularization.
- Local learning progress tracking and dark mode.
- Exercises, self-assessment questions, and recommended reading.

## Run locally

No build process is required for the current website.

```bash
git clone https://github.com/Wr0ng666/ai-learning.git
cd ai-learning
```

Open `index.html` in a web browser. An internet connection is needed to load MathJax from its CDN. Python examples can be copied into a local Python environment or Jupyter Notebook; they are not executed directly by the website.

Learning progress is stored locally in the browser and is not synchronized across devices.

## Course updates

The website is maintained as a cumulative learning resource. New lessons are appended to `index.html`, preserving earlier chapters and interactive features. Git provides a version history, and GitHub Pages can publish updates from the main branch once configured.

## Long-term learning goals

- Build an end-to-end machine learning and data science pipeline.
- Implement a miniature GPT-style language model from scratch.
- Design reproducible experiments for LLM evaluation and inference optimization.
- Develop the ability to connect mathematical theory, numerical algorithms, and AI engineering practice.

---

*Learn the mathematics. Implement the algorithms. Understand the systems.*
