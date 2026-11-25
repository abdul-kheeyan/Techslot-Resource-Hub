import dotenv from "dotenv";
import { readFile } from "node:fs/promises";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Category from "./models/Category.js";
import Resource from "./models/Resource.js";
import User from "./models/User.js";
import app from "./app.js";

dotenv.config();

const port = Number(process.env.PORT) || 5000;

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  throw new Error("MONGO_URI and JWT_SECRET must be set in the server environment.");
}

await mongoose.connect(process.env.MONGO_URI);
console.log("Connected to MongoDB.");

const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const adminPassword = process.env.ADMIN_PASSWORD;
if (!adminEmail || !adminPassword || adminPassword.length < 12) {
  throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters.");
}
const admin = await User.findOne({ email: adminEmail }).select("+password");
if (!admin) {
  await User.create({
    name: "TECHSLOT Admin",
    email: adminEmail,
    password: await bcrypt.hash(adminPassword, 12),
    role: "admin",
  });
} else if (admin.role !== "admin") {
  throw new Error("ADMIN_EMAIL is already registered as a standard user. Use a separate admin email.");
} else if (!await bcrypt.compare(adminPassword, admin.password)) {
  admin.password = await bcrypt.hash(adminPassword, 12);
  await admin.save();
  console.log("Admin password synchronized with the configured environment.");
}

const seededCategories = [
  { name: "PDFs & Notes", slug: "pdfs-notes", description: "Study notes, PDFs, and reference material." },
  { name: "Web Development", slug: "web-development", description: "Free HTML, CSS, JavaScript, frontend, and backend learning resources." },
  { name: "AI & Machine Learning", slug: "ai-machine-learning", description: "Courses, tools, datasets, and guides for AI and machine learning." },
  { name: "Data Science", slug: "data-science", description: "Data analysis, visualization, statistics, and Python learning resources." },
  { name: "DSA Resources", slug: "dsa-resources", description: "Algorithms, data structures, interview preparation, and coding practice." },
  { name: "React Components", slug: "react-components", description: "Reusable React components and UI patterns." },
  { name: "UI Components", slug: "ui-components", description: "Accessible interface components and design resources." },
  { name: "AI Prompts", slug: "ai-prompts", description: "Practical prompts and prompt-engineering resources." },
  { name: "Developer Tools", slug: "developer-tools", description: "Tools that help developers build, test, and ship software." },
  { name: "Templates", slug: "templates", description: "Starter projects and ready-to-customize templates." },
  { name: "Cheat Sheets", slug: "cheat-sheets", description: "Quick references for languages, frameworks, and tools." },
  { name: "Other Resources", slug: "other-resources", description: "Useful resources that do not fit another category." },
];

await Promise.all(seededCategories.map(({ name, slug, description }) =>
  Category.updateOne(
    { slug },
    { $setOnInsert: { name, slug, description } },
    { upsert: true },
  ),
));

const categoryBySlug = Object.fromEntries(
  (await Category.find({ slug: { $in: seededCategories.map((category) => category.slug) } }).lean())
    .map((category) => [category.slug, category]),
);

const curatedResources = [
  {
    title: "MDN Web Docs",
    slug: "mdn-web-docs",
    shortDescription: "The definitive free reference for HTML, CSS, JavaScript, APIs, and the open web.",
    description: "MDN provides standards-based documentation, tutorials, examples, browser compatibility data, and learning paths for frontend web development.",
    category: "web-development",
    type: "External Link",
    externalUrl: "https://developer.mozilla.org/",
    featured: true,
  },
  {
    title: "The Odin Project",
    slug: "the-odin-project",
    shortDescription: "A complete free full-stack web development curriculum with projects and community support.",
    description: "Learn HTML, CSS, JavaScript, Git, Node.js, React, databases, and deployment through a structured open-source curriculum.",
    category: "web-development",
    type: "External Link",
    externalUrl: "https://www.theodinproject.com/",
    featured: true,
  },
  {
    title: "freeCodeCamp",
    slug: "freecodecamp",
    shortDescription: "Interactive coding lessons and certifications in web development, Python, data, and more.",
    description: "A nonprofit learning platform offering thousands of hours of free courses, coding challenges, projects, and certifications.",
    category: "web-development",
    type: "External Link",
    externalUrl: "https://www.freecodecamp.org/",
  },
  {
    title: "web.dev",
    slug: "web-dev",
    shortDescription: "Google's practical guides for building fast, accessible, secure, and modern websites.",
    description: "Explore web fundamentals, Core Web Vitals, accessibility, performance, Progressive Web Apps, and modern browser APIs.",
    category: "web-development",
    type: "External Link",
    externalUrl: "https://web.dev/",
  },
  {
    title: "Full Stack Open",
    slug: "full-stack-open",
    shortDescription: "Build modern web applications with React, Node.js, GraphQL, TypeScript, and testing.",
    description: "The University of Helsinki's free course covers modern JavaScript, React, Redux, Express, MongoDB, GraphQL, TypeScript, and CI/CD.",
    category: "web-development",
    type: "External Link",
    externalUrl: "https://fullstackopen.com/",
  },
  {
    title: "JavaScript.info",
    slug: "javascript-info",
    shortDescription: "A detailed free tutorial covering modern JavaScript from fundamentals to advanced topics.",
    description: "A comprehensive, example-driven guide to the language, browser APIs, asynchronous JavaScript, and object-oriented concepts.",
    category: "web-development",
    type: "External Link",
    externalUrl: "https://javascript.info/",
  },
  {
    title: "CSS-Tricks",
    slug: "css-tricks",
    shortDescription: "Practical CSS articles, guides, snippets, and responsive design techniques.",
    description: "Learn modern layout systems, animations, accessibility, responsive design, and creative CSS patterns through practical examples.",
    category: "web-development",
    type: "Tool",
    externalUrl: "https://css-tricks.com/",
  },
  {
    title: "Frontend Mentor",
    slug: "frontend-mentor",
    shortDescription: "Free frontend coding challenges that turn design files into real projects.",
    description: "Practice HTML, CSS, JavaScript, React, and responsive implementation with realistic projects and community solutions.",
    category: "web-development",
    type: "External Link",
    externalUrl: "https://www.frontendmentor.io/",
  },
  {
    title: "GitHub Skills",
    slug: "github-skills",
    shortDescription: "Learn Git, GitHub Actions, Pages, pull requests, and collaboration in interactive courses.",
    description: "Free hands-on courses that run inside GitHub repositories and teach practical workflow skills.",
    category: "developer-tools",
    type: "External Link",
    externalUrl: "https://skills.github.com/",
  },
  {
    title: "Postman Academy",
    slug: "postman-academy",
    shortDescription: "Free API learning paths covering requests, testing, automation, and collaboration.",
    description: "Learn API concepts and Postman workflows with guided, self-paced lessons and hands-on learning.",
    category: "developer-tools",
    type: "External Link",
    externalUrl: "https://academy.postman.com/",
  },
  {
    title: "Roadmap.sh",
    slug: "roadmap-sh",
    shortDescription: "Community-maintained learning roadmaps and guides for developers and DevOps.",
    description: "Explore visual skill maps for frontend, backend, DevOps, AI engineering, system design, and many other roles.",
    category: "developer-tools",
    type: "External Link",
    externalUrl: "https://roadmap.sh/",
  },
  {
    title: "RegexOne",
    slug: "regexone",
    shortDescription: "Interactive lessons that teach regular expressions through guided exercises.",
    description: "Learn regex syntax progressively with practical examples and instant interactive challenges.",
    category: "cheat-sheets",
    type: "External Link",
    externalUrl: "https://regexone.com/",
  },
  {
    title: "Kaggle Learn",
    slug: "kaggle-learn",
    shortDescription: "Short, practical courses for Python, pandas, machine learning, SQL, and deep learning.",
    description: "Complete guided notebooks and exercises directly in Kaggle with immediate hands-on practice.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://www.kaggle.com/learn",
    featured: true,
  },
  {
    title: "Google Machine Learning Crash Course",
    slug: "google-machine-learning-crash-course",
    shortDescription: "Google's free machine learning course with lessons, videos, and TensorFlow exercises.",
    description: "A practical introduction to ML concepts, models, evaluation, training, fairness, and TensorFlow.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://developers.google.com/machine-learning/crash-course",
  },
  {
    title: "DeepLearning.AI Short Courses",
    slug: "deeplearning-ai-short-courses",
    shortDescription: "Short free courses on generative AI, LLMs, agents, and practical AI development.",
    description: "Learn from industry and university experts through concise courses built with leading AI organizations.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://www.deeplearning.ai/short-courses/",
    featured: true,
  },
  {
    title: "Fast.ai",
    slug: "fast-ai",
    shortDescription: "A practical free course and library for machine learning and deep learning.",
    description: "Fast.ai teaches applied deep learning through code-first lessons while emphasizing responsible and practical use.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://course.fast.ai/",
  },
  {
    title: "Hugging Face NLP Course",
    slug: "hugging-face-nlp-course",
    shortDescription: "Learn Transformers, NLP, datasets, tokenizers, and model deployment for free.",
    description: "A practical open-source course using the Hugging Face ecosystem, from basic Transformer concepts to production workflows.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://huggingface.co/learn/nlp-course/",
  },
  {
    title: "PyTorch Tutorials",
    slug: "pytorch-tutorials",
    shortDescription: "Official interactive tutorials for tensors, neural networks, training, and deployment.",
    description: "Build deep learning skills with the official PyTorch documentation and practical beginner-to-advanced examples.",
    category: "ai-machine-learning",
    type: "Tool",
    externalUrl: "https://pytorch.org/tutorials/",
  },
  {
    title: "TensorFlow Tutorials",
    slug: "tensorflow-tutorials",
    shortDescription: "Official TensorFlow examples for vision, text, sequences, generative AI, and production.",
    description: "Free official tutorials and guides for TensorFlow and Keras across a wide range of machine learning applications.",
    category: "ai-machine-learning",
    type: "Tool",
    externalUrl: "https://www.tensorflow.org/tutorials",
  },
  {
    title: "Scikit-learn Documentation",
    slug: "scikit-learn-documentation",
    shortDescription: "Official guides, examples, and API reference for classical machine learning in Python.",
    description: "Learn and implement preprocessing, regression, classification, clustering, model selection, and pipelines.",
    category: "ai-machine-learning",
    type: "Tool",
    externalUrl: "https://scikit-learn.org/stable/",
  },
  {
    title: "CS50's Introduction to AI",
    slug: "cs50-introduction-to-ai",
    shortDescription: "Harvard CS50's free course covering search, optimization, machine learning, and neural networks.",
    description: "Explore AI concepts through Python projects in search algorithms, game AI, reinforcement learning, and machine learning.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://cs50.harvard.edu/ai/",
  },
  {
    title: "Stanford CS229",
    slug: "stanford-cs229",
    shortDescription: "Stanford's foundational machine learning course with lectures, notes, and assignments.",
    description: "Study supervised and unsupervised learning, deep learning, reinforcement learning, and ML theory from Stanford.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://cs229.stanford.edu/",
  },
  {
    title: "Papers with Code",
    slug: "papers-with-code",
    shortDescription: "Discover machine learning papers and connect them to public code implementations.",
    description: "Browse ML papers by task and find datasets, leaderboards, and open-source implementations.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://paperswithcode.com/",
  },
  {
    title: "Hugging Face Course",
    slug: "hugging-face-course",
    shortDescription: "Learn to use Transformers, evaluate models, and build applications with the Hugging Face ecosystem.",
    description: "A free course covering pretrained models, datasets, training, evaluation, inference, and model sharing.",
    category: "ai-machine-learning",
    type: "External Link",
    externalUrl: "https://huggingface.co/learn",
  },
  {
    title: "Python for Data Analysis",
    slug: "python-for-data-analysis",
    shortDescription: "Official pandas tutorials and a practical route to data manipulation with Python.",
    description: "Learn how to load, clean, transform, aggregate, visualize, and analyze tabular data using pandas.",
    category: "data-science",
    type: "Tool",
    externalUrl: "https://pandas.pydata.org/docs/getting_started/index.html",
  },
  {
    title: "Matplotlib Tutorials",
    slug: "matplotlib-tutorials",
    shortDescription: "Official examples and tutorials for Python data visualization.",
    description: "Create static, animated, and interactive charts with Matplotlib using a library of tested examples.",
    category: "data-science",
    type: "Tool",
    externalUrl: "https://matplotlib.org/stable/tutorials/",
  },
  {
    title: "OpenML",
    slug: "openml",
    shortDescription: "Find open datasets, tasks, runs, and reproducible machine learning experiments.",
    description: "An open platform for discovering and sharing datasets and reproducible ML evaluations.",
    category: "data-science",
    type: "External Link",
    externalUrl: "https://www.openml.org/",
  },
  {
    title: "StatQuest",
    slug: "statquest",
    shortDescription: "Clear and accessible explanations of statistics, data science, and machine learning.",
    description: "Watch beginner-friendly videos that explain concepts such as regression, PCA, trees, neural networks, and model metrics.",
    category: "data-science",
    type: "External Link",
    externalUrl: "https://statquest.org/",
  },
  {
    title: "NeetCode",
    slug: "neetcode",
    shortDescription: "Structured coding interview preparation with DSA roadmaps and explained solutions.",
    description: "Practice essential data structures and algorithms using a curated roadmap and clear video explanations.",
    category: "dsa-resources",
    type: "External Link",
    externalUrl: "https://neetcode.io/",
  },
  {
    title: "VisuAlgo",
    slug: "visualgo",
    shortDescription: "Interactive visualizations for sorting, graphs, trees, structures, and algorithms.",
    description: "Understand algorithm behavior step by step through animated visualizations and simulations.",
    category: "dsa-resources",
    type: "Tool",
    externalUrl: "https://visualgo.net/",
  },
  {
    title: "LeetCode",
    slug: "leetcode",
    shortDescription: "Coding problems for practicing data structures, algorithms, and interview patterns.",
    description: "A large problem library with discussions, mock assessments, contests, and company-oriented practice tracks.",
    category: "dsa-resources",
    type: "External Link",
    externalUrl: "https://leetcode.com/",
  },
];

const resourceArtworkByCategory = {
  "web-development": "/images/resources/web-development.svg",
  "ai-machine-learning": "/images/resources/ai-machine-learning.svg",
  "data-science": "/images/resources/data-science.svg",
  "dsa-resources": "/images/resources/dsa-resources.svg",
  "developer-tools": "/images/resources/developer-tools.svg",
  "cheat-sheets": "/images/resources/cheat-sheets.svg",
};

await Promise.all(curatedResources.map(async (resource) => {
  const category = categoryBySlug[resource.category];
  if (!category) return;
  const thumbnail = resourceArtworkByCategory[resource.category] || "";
  await Resource.updateOne(
    { slug: resource.slug },
    {
      $setOnInsert: {
        title: resource.title,
        slug: resource.slug,
        shortDescription: resource.shortDescription,
        description: resource.description,
        category: category._id,
        type: resource.type,
        thumbnail,
        externalUrl: resource.externalUrl,
        featured: resource.featured === true,
        published: true,
      },
    },
    { upsert: true },
  );
  if (thumbnail) {
    await Resource.updateOne(
      { slug: resource.slug, $or: [{ thumbnail: "" }, { thumbnail: { $exists: false } }] },
      { $set: { thumbnail } },
    );
  }
}));

const reactComponentsCategory = await Category.findOneAndUpdate(
  { slug: "react-components" },
  { $setOnInsert: { name: "React Components", slug: "react-components" } },
  { upsert: true, new: true },
);
const glassFolderCode = await readFile(
  new URL("../../client/src/components/ui/glass-folder-cards.tsx", import.meta.url),
  "utf8",
);
const eliasHeroCode = await readFile(
  new URL("../../client/src/components/ui/elias-author-hero.tsx", import.meta.url),
  "utf8",
);
await Resource.updateOne(
  { slug: "glass-folder-cards" },
  {
    $setOnInsert: {
      title: "Glass Folder Cards",
      slug: "glass-folder-cards",
      shortDescription: "Interactive frosted-glass folders with animated file stacks and generated artwork.",
      description: "A self-contained React and TypeScript component. Hover to tilt the glass, click to open the folder, use + to add a file, or use the menu button for folder actions. The artwork is generated locally, and an image prop is available for custom artwork.",
      category: reactComponentsCategory._id,
      type: "Component",
      thumbnail: "/images/glass-folder-cards.png",
      componentCode: glassFolderCode,
      featured: true,
      published: true,
    },
  },
  { upsert: true },
);
await Resource.updateOne(
  { slug: "elias-author-hero" },
  {
    $setOnInsert: {
      title: "Elias Author Hero",
      slug: "elias-author-hero",
      shortDescription: "Editorial author hero with animated typography, book carousel, portrait parallax, and a self-writing letter.",
      description: "A polished React and TypeScript hero inspired by an editorial author portfolio. It includes responsive navigation, layered motion, an interactive book card, cursor spotlight effects, and a letter animation. Uses motion/react and lucide-react.",
      category: reactComponentsCategory._id,
      type: "Component",
      thumbnail: "/images/elias-author-hero.png",
      componentCode: eliasHeroCode,
      featured: true,
      published: true,
    },
  },
  { upsert: true },
);

app.listen(port, () => {
  console.log(`TECHSLOT API listening on port ${port}.`);
});
