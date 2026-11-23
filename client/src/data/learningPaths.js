export const learningPaths = [
  {
    slug: "frontend-web-development",
    title: "Frontend Web Development",
    level: "Beginner to intermediate",
    summary: "Go from the fundamentals of the web to building polished, accessible interfaces with React.",
    image: "/images/roadmaps/frontend-web-development.svg",
    steps: [
      {
        title: "Learn how the web works",
        description: "Start with semantic HTML, CSS, responsive layouts, and browser fundamentals.",
        resources: [{ label: "MDN Learn Web Development", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" }],
      },
      {
        title: "Build JavaScript foundations",
        description: "Practice variables, functions, arrays, objects, modules, and asynchronous code.",
        resources: [{ label: "The Modern JavaScript Tutorial", url: "https://javascript.info/" }],
      },
      {
        title: "Use Git and GitHub",
        description: "Track changes, work with branches, and learn the basics of collaborating on projects.",
        resources: [{ label: "GitHub Skills", url: "https://skills.github.com/" }],
      },
      {
        title: "Create interfaces with React",
        description: "Learn components, props, state, events, and how to structure a React application.",
        resources: [{ label: "React Learn", url: "https://react.dev/learn" }],
      },
      {
        title: "Ship real projects",
        description: "Build responsive projects, then improve accessibility, performance, and quality.",
        resources: [
          { label: "Frontend Mentor Challenges", url: "https://www.frontendmentor.io/challenges" },
          { label: "web.dev Learn", url: "https://web.dev/learn" },
        ],
      },
    ],
  },
  {
    slug: "backend-full-stack",
    title: "Backend & Full-Stack Development",
    level: "JavaScript foundations helpful",
    summary: "Learn to build APIs, connect a database, test your application, and prepare it for production.",
    image: "/images/roadmaps/backend-full-stack.svg",
    steps: [
      {
        title: "Understand Node.js",
        description: "Learn how JavaScript runs on the server and practice modules, files, and asynchronous work.",
        resources: [{ label: "Node.js Learn", url: "https://nodejs.org/en/learn" }],
      },
      {
        title: "Build HTTP APIs",
        description: "Understand requests and responses, then create routes and middleware with Express.",
        resources: [
          { label: "MDN HTTP Overview", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" },
          { label: "Express Getting Started", url: "https://expressjs.com/en/starter/installing.html" },
        ],
      },
      {
        title: "Store and query data",
        description: "Learn document database concepts, schema design, queries, and data validation.",
        resources: [{ label: "MongoDB Manual", url: "https://www.mongodb.com/docs/manual/" }],
      },
      {
        title: "Test APIs and integrations",
        description: "Practice sending requests, organizing collections, and checking API behavior.",
        resources: [{ label: "Postman Academy", url: "https://academy.postman.com/" }],
      },
      {
        title: "Review security and deployment",
        description: "Study common web risks and learn the deployment workflow for a Node.js service.",
        resources: [
          { label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
          { label: "Render Node.js Guides", url: "https://render.com/docs/deploy-node-express-app" },
        ],
      },
    ],
  },
  {
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    level: "Beginner friendly",
    summary: "Build a foundation in Python and data, then progress through machine learning, deep learning, and LLMs.",
    image: "/images/roadmaps/ai-machine-learning.svg",
    steps: [
      {
        title: "Start with Python and data",
        description: "Learn Python basics, notebooks, and data analysis before training models.",
        resources: [
          { label: "Kaggle Learn: Python", url: "https://www.kaggle.com/learn/python" },
          { label: "Kaggle Learn: Pandas", url: "https://www.kaggle.com/learn/pandas" },
        ],
      },
      {
        title: "Understand machine learning basics",
        description: "Study model training, validation, loss, and common supervised learning approaches.",
        resources: [{ label: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }],
      },
      {
        title: "Practice classical ML",
        description: "Work through preprocessing, classification, regression, and evaluation with real datasets.",
        resources: [{ label: "Scikit-learn Getting Started", url: "https://scikit-learn.org/stable/getting_started.html" }],
      },
      {
        title: "Explore deep learning",
        description: "Learn neural network concepts and build practical models with a deep learning framework.",
        resources: [
          { label: "Practical Deep Learning for Coders", url: "https://course.fast.ai/" },
          { label: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/" },
        ],
      },
      {
        title: "Move into NLP and LLMs",
        description: "Learn about Transformers, pretrained models, datasets, and modern language-model workflows.",
        resources: [
          { label: "Hugging Face Course", url: "https://huggingface.co/learn" },
          { label: "DeepLearning.AI Short Courses", url: "https://www.deeplearning.ai/short-courses/" },
        ],
      },
    ],
  },
];
