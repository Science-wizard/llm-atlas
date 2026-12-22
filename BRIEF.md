# llm-atlas
teaches about llms.


# LLM Atlas
### Inside the Intelligence — From Zero to Understanding Large Language Models

> Don't just use intelligence. Understand how it is engineered.

LLM Atlas is an interactive educational platform designed to explain the complete engineering, mathematics, computer science, and architecture behind Large Language Models (LLMs).

The objective is to take an existing, comprehensive LLM-building repository and transform its knowledge into an accessible, beautifully structured, deeply interconnected learning experience.

This is not another generic AI documentation website.

It is an attempt to make the engineering behind modern artificial intelligence understandable, one concept at a time.

---

# 1. THE VISION

I have an existing GitHub repository that teaches how to build Large Language Models.

It is an extensive educational and engineering project containing implementations, concepts, experiments, code, and explanations related to building LLMs.

Your first responsibility is to thoroughly understand that repository.

Do not immediately start designing the website.

First, investigate the entire repository.

Understand:
- Its directory structure.
- Its learning progression.
- Its mathematical foundations.
- Its programming implementations.
- Its machine learning concepts.
- Its neural network architectures.
- Its transformer implementations.
- Its training procedures.
- Its tokenization mechanisms.
- Its attention mechanisms.
- Its optimization techniques.
- Its inference mechanisms.
- Its practical experiments.
- Its dependencies and external libraries.

Read the actual source code, notebooks, documentation, and supporting resources.

I want you to understand what the original author has built and why each component exists.

The new website should act as a comprehensive educational companion to that repository.

**Important:** The original repository is the source of truth. Do not invent features, implementations, or learning materials that supposedly exist in it.

When introducing supplementary explanations, clearly distinguish them from the original repository's actual contents.

---

# 2. THE CENTRAL OBJECTIVE

Imagine a student who knows absolutely nothing about Large Language Models.

They visit this website.

Initially, they might not understand:

- What artificial intelligence actually means.
- What machine learning is.
- Why neural networks exist.
- What mathematical operations happen inside a neural network.
- What a tensor represents.
- Why matrices are important.
- What embeddings are.
- Why tokenization is necessary.
- How attention works.
- Why transformers changed language modeling.
- How an LLM learns from data.
- How billions of parameters are trained.
- How a trained model generates text.

Our responsibility is to take that student from complete unfamiliarity to a strong engineering-level understanding.

Every concept should build upon previously understood concepts.

Never assume that the learner already knows something simply because it is considered fundamental in machine learning.

Explain the fundamentals properly.

---

# 3. THE LEARNING PHILOSOPHY

Follow these principles throughout the website.

### A. First Principles

Explain WHY something exists before explaining HOW it works.

For example:

Don't immediately introduce self-attention equations.

First explain:

1. What problem does a language model face when processing a sentence?
2. Why does understanding context matter?
3. Why are relationships between words important?
4. Why were earlier approaches insufficient?
5. What problem does attention solve?
6. How does self-attention solve it mathematically?
7. How is it implemented in code?

The learner should understand the necessity of an invention before encountering its implementation.

### B. Zero to Mastery

Every major subject should follow a progression:

- Intuition.
- Fundamental definition.
- Why it exists.
- How it works.
- Mathematical foundation.
- Visual explanation.
- Worked example.
- Python implementation.
- Connection to other concepts.
- Practical application.
- Knowledge assessment.

### C. Connected Knowledge

Never present concepts as isolated definitions.

Explain how they connect.

For example:

Linear Algebra → Vectors → Matrices → Matrix Multiplication → Tensors → Neural Networks → Embeddings → Attention → Transformers → LLMs.

Build a connected knowledge system.

### D. Engineering Perspective

The learner should understand what actually happens inside a computer.

Explain:
- What data enters a component.
- How the data is represented.
- What operations are performed.
- What transformations happen.
- What comes out.
- Why the operation is necessary.
- How the operation is implemented in Python.
- How the component connects to the larger architecture.

The objective is understanding, not memorization.

---

# 4. WEBSITE STRUCTURE

Build a comprehensive educational website with the following major sections.

These are proposed educational categories. Map the actual repository contents into them, and identify additional or missing subjects rather than pretending every category is implemented in the source repository.

## 01. Foundations of Artificial Intelligence

Explain the foundations:

- What is intelligence?
- What is artificial intelligence?
- Artificial Intelligence vs Machine Learning.
- Supervised Learning.
- Unsupervised Learning.
- Reinforcement Learning.
- Deep Learning.
- Neural Networks.
- What is a model?
- What is training?
- What is inference?
- What are parameters?
- What are hyperparameters?

Establish the conceptual foundation before moving into LLM engineering.

## 02. Mathematics Behind LLMs

Build mathematical intuition.

Topics:

- Scalars, vectors and matrices.
- Linear algebra.
- Matrix multiplication.
- Dot products.
- Vector spaces.
- Probability theory.
- Conditional probability.
- Probability distributions.
- Statistics.
- Calculus.
- Derivatives.
- Partial derivatives.
- Gradients.
- Chain rule.
- Gradient descent.
- Optimization.

For every mathematical concept, explain why it is required in LLM engineering.

Include numerical examples.

## 03. Python and Computational Foundations

Explain the programming foundations required to understand the implementation.

Topics:

- Python fundamentals.
- NumPy.
- Arrays and tensors.
- Tensor dimensions.
- Tensor operations.
- Broadcasting.
- PyTorch.
- Automatic differentiation.
- Computational graphs.
- GPU computation.
- Memory and computational complexity.

## 04. Neural Networks

Explain how neural networks actually work.

Topics:

- Artificial neurons.
- Perceptrons.
- Layers.
- Weights and biases.
- Activation functions.
- Forward propagation.
- Loss functions.
- Backpropagation.
- Gradient descent.
- Training loops.
- Overfitting and underfitting.
- Regularization.
- Initialization.

Include visual explanations of data moving through a neural network.

## 05. Understanding Language

Explain how computers represent and process human language.

Topics:

- Natural Language Processing.
- Text representation.
- Vocabulary.
- Tokenization.
- Token IDs.
- Character-level tokenization.
- Subword tokenization.
- Byte Pair Encoding.
- Word embeddings.
- Positional information.
- Context.

Show actual examples of sentences being transformed into tokens and numerical representations.

## 06. Attention Mechanisms

Give attention the depth it deserves.

Topics:

- Why attention was necessary.
- Query, Key and Value.
- Dot-product attention.
- Scaled dot-product attention.
- Attention scores.
- Softmax.
- Attention weights.
- Context vectors.
- Causal masking.
- Self-attention.
- Multi-head attention.

Include animated or interactive explanations wherever appropriate.

The learner should be able to understand how information flows between tokens.

## 07. Transformer Architecture

Explain the transformer architecture from the ground up.

Topics:

- Historical motivation.
- Encoder architecture.
- Decoder architecture.
- Encoder-decoder architecture.
- Transformer blocks.
- Multi-head attention.
- Feed-forward networks.
- Residual connections.
- Layer normalization.
- Positional encoding.
- Causal attention.
- Autoregressive generation.

Break the architecture into individual components.

Explain the purpose of every component.

## 08. Building a Language Model

This is where theoretical understanding becomes practical engineering.

Topics should reflect the original repository:

- Preparing datasets.
- Loading text.
- Tokenization.
- Creating training sequences.
- Building embeddings.
- Implementing attention.
- Implementing transformer blocks.
- Building the language model.
- Forward passes.
- Loss calculation.
- Training loops.
- Backpropagation.
- Optimizers.
- Model evaluation.
- Text generation.

Wherever possible, connect each explanation to the actual implementation in the original repository.

## 09. Training and Optimization

Explain what happens when an LLM learns.

Topics:

- Training data.
- Batches.
- Epochs.
- Sequence length.
- Next-token prediction.
- Cross-entropy loss.
- Gradient descent.
- Adam and related optimizers.
- Learning rate.
- Learning-rate scheduling.
- Checkpointing.
- Training stability.
- Computational requirements.
- GPU utilization.
- Training efficiency.

Explain the engineering challenges associated with training larger models.

## 10. Inference and Generation

Explain how trained models produce responses.

Topics:

- Inference.
- Autoregressive generation.
- Logits.
- Probability distributions.
- Temperature.
- Top-k sampling.
- Top-p sampling.
- Greedy decoding.
- Context windows.
- KV caching.
- Generation loops.

Show the complete process of generating a response token by token.

## 11. Advanced LLM Engineering

Create an advanced section based on the original repository and supplementary material.

Potential subjects:

- Scaling laws.
- Parameter efficiency.
- Fine-tuning.
- Instruction tuning.
- Supervised fine-tuning.
- RLHF.
- Quantization.
- Distributed training.
- Model evaluation.
- Retrieval-Augmented Generation.
- Inference optimization.

Clearly distinguish implemented subjects from supplementary learning material.

---

# 5. THE INTERACTIVE LEARNING EXPERIENCE

This is extremely important.

I don't want a website that simply displays paragraphs of text.

I want the learner to SEE concepts happening.

Implement interactive demonstrations wherever technically meaningful.

Examples:

### Neural Network Playground

Allow learners to visualize:
- Input values.
- Weights.
- Biases.
- Activations.
- Forward propagation.
- Output values.

### Matrix Multiplication Playground

Let learners enter matrices and see how multiplication happens step by step.

### Tokenization Playground

Enter a sentence and visualize:
- Individual tokens.
- Token IDs.
- Token boundaries.
- Numerical representations.

### Attention Playground

Visualize how different tokens attend to one another.

Show:
- Query.
- Key.
- Value.
- Attention scores.
- Softmax probabilities.
- Final weighted representation.

### Transformer Architecture Explorer

Create an interactive transformer architecture.

Let users select individual components and understand their responsibilities.

### Next Token Prediction

Allow learners to observe how a language model predicts the next token from a probability distribution.

### Training Visualization

Show a simplified training process.

Visualize:
- Predictions.
- Loss.
- Gradients.
- Parameter updates.
- Learning progression.

These demonstrations should be educationally meaningful, not decorative animations.

---

# 6. CONNECTING THE WEBSITE TO THE ORIGINAL REPOSITORY

This is the most important architectural requirement.

The website must maintain a meaningful relationship with the original GitHub repository.

For every relevant learning concept:

1. Explain the underlying theory.
2. Identify where it appears in the original repository.
3. Reference the actual file or notebook.
4. Explain the relevant implementation.
5. Walk through the code.
6. Explain how that implementation connects to the larger system.

Include a dedicated section:

## Explore the Original Implementation

Learners should be able to move from an explanation directly to the corresponding implementation.

Provide:
- Original file paths.
- Relevant code snippets.
- Notebook references.
- GitHub links when available.
- Explanations of important functions and classes.

Do not fabricate file paths or code references.

If the original repository changes, make the website's references easy to update.

Do not unnecessarily duplicate the original repository.

The two repositories should have separate responsibilities:

**Original repository:** Implementation and experimentation.

**LLM Atlas:** Understanding, explanation, visualization and learning.

---

# 7. WEBSITE DESIGN AND USER EXPERIENCE

I want this to feel like a premium educational technology product.

Take inspiration from the presentation quality of modern developer documentation, interactive science platforms and beautifully designed educational websites.

Visual direction:

- Modern.
- Colorful.
- Sophisticated.
- Technically oriented.
- Minimal visual clutter.
- Excellent typography.
- Beautiful diagrams.
- Smooth animations.
- Intuitive navigation.
- Responsive design.

Do not make it look like a generic AI-generated landing page.

Avoid excessive gradients, unnecessary glowing effects and repetitive cards.

Prioritize information architecture and readability.

### Landing Page

The homepage should immediately communicate the mission.

Suggested hero:

**Understand How Intelligence Is Built.**

Explore the mathematics, algorithms, architectures and engineering principles behind Large Language Models.

From your first neural network to understanding transformer architectures, discover the technology behind modern AI.

Primary CTA: Start Learning.

Secondary CTA: Explore the Architecture.

Below the hero, introduce:

- The learning roadmap.
- Major learning modules.
- Interactive demonstrations.
- The original repository.
- Learning progression.

### Learning Interface

Every lesson should have:

- Clear title.
- Learning objectives.
- Conceptual explanation.
- Visual demonstrations.
- Mathematical foundations.
- Code examples.
- Connections to other concepts.
- Key takeaways.
- Knowledge checks.
- Previous and next navigation.

Include a sidebar for navigating the learning curriculum.

Make the interface comfortable for extended learning sessions.

---

# 8. KNOWLEDGE GRAPH

Create a connected learning map.

The learner should understand how one subject depends on another.

For example:

Linear Algebra
    ↓
Vectors and Matrices
    ↓
Tensor Operations
    ↓
Neural Networks
    ↓
Embeddings
    ↓
Attention
    ↓
Transformers
    ↓
Language Models
    ↓
LLM Training
    ↓
Inference

This is only an illustrative dependency chain.

Build the actual knowledge graph after inspecting the original repository.

Allow learners to navigate between related concepts.

A learner studying attention should be able to discover the mathematical and computational foundations behind it.

---

# 9. LEARNING PROGRESSION

Implement a learning progression system.

Possible features:

- Completed lessons.
- Learning progress.
- Bookmarks.
- Knowledge checks.
- Concept prerequisites.
- Recommended next lessons.
- Personal learning notes.

If persistence is implemented, prefer a simple architecture initially.

Do not introduce unnecessary backend infrastructure.

The platform should remain usable without requiring account creation.

---

# 10. TECHNICAL EXPECTATIONS

Before choosing the architecture:

1. Inspect the existing repository.
2. Identify the original project's technologies.
3. Inspect the current development environment.
4. Propose a suitable architecture for the new website.
5. Keep the implementation maintainable.

Choose technologies that make interactive educational experiences practical.

Preferred direction:

- Modern React-based frontend.
- TypeScript.
- Next.js or an appropriate lightweight alternative.
- Tailwind CSS.
- Reusable components.
- Mathematical visualization libraries where useful.
- Interactive charts and diagrams.
- Markdown or structured lesson content.

Do not introduce dependencies without a meaningful reason.

Organize educational content separately from UI components.

The website should be easy to expand as more subjects are added.

---

# 11. CONTENT QUALITY REQUIREMENTS

These requirements are non-negotiable.

1. Never explain a complex concept using another unexplained complex concept.
2. Define technical terminology when first introduced.
3. Explain mathematical equations symbol by symbol.
4. Use numerical examples wherever possible.
5. Explain code line by line when the implementation is educationally important.
6. Explain WHY an algorithm works, not merely what it does.
7. Connect theory to actual implementation.
8. Distinguish simplified demonstrations from production implementations.
9. Never fabricate information about the original repository.
10. Maintain technical accuracy.
11. Avoid shallow explanations.
12. Avoid unnecessary repetition.
13. Make advanced concepts accessible without oversimplifying them.

The objective is genuine understanding.

---

# 12. YOUR WORKFLOW

Work in the following order.

### Phase 1: Repository Intelligence

Inspect the original repository thoroughly.

Create an internal understanding of:
- Its complete structure.
- Its educational progression.
- Its implementations.
- Its important dependencies.
- Its strengths.
- Its missing explanations.
- Its connections between concepts.

Produce a repository analysis document before implementation.

### Phase 2: Information Architecture

Design the educational curriculum.

Map original repository files to relevant learning concepts.

Identify supplementary topics required to make the learning experience complete.

Create a clear navigation structure.

### Phase 3: Product Design

Design:
- Homepage.
- Learning dashboard.
- Curriculum navigation.
- Individual lesson pages.
- Interactive playgrounds.
- Architecture explorer.
- Knowledge graph.
- Progress tracking.

### Phase 4: Implementation

Build the website progressively.

Prioritize:
1. Homepage.
2. Curriculum structure.
3. Learning pages.
4. Repository integration.
5. Interactive demonstrations.
6. Knowledge graph.
7. Progress tracking.

### Phase 5: Quality Assurance

Verify:
- Navigation.
- Responsiveness.
- Mathematical correctness.
- Code examples.
- Repository references.
- Interactive components.
- Accessibility.
- Performance.

Do not leave placeholder pages pretending to be completed lessons.

If a section is not implemented, clearly indicate its status.

---

# 13. THE FINAL EXPERIENCE

Imagine someone opening LLM Atlas for the first time.

They should feel:

"I finally understand where to begin."

As they progress:

"Now I understand why neural networks work."

Later:

"I understand how attention operates mathematically."

Eventually:

"I can understand the architecture of a transformer and implement its components myself."

And finally:

"I understand how a Large Language Model is constructed, trained and used."

That is the experience we are building.

---

# FINAL INSTRUCTION

Before writing code, understand the original repository.

Do not rush.

Do not build a superficial website.

Do not mistake a visually impressive interface for an educationally useful product.

I want you to translate a substantial body of engineering knowledge into an extraordinary learning experience.

Every page should teach something meaningful.

Every visualization should clarify an idea.

Every code example should develop engineering intuition.

Every concept should connect to something larger.

**The ultimate goal is not to teach someone how to use an LLM. It is to help them understand how to build one.**

Build LLM Atlas.
