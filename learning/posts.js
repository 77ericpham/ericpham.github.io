/**
 * ============================================================
 *  LEARNING POSTS — list of blog posts.
 *
 *  To add a post:
 *   1. Write it in Markdown: learning/posts/<slug>.md
 *   2. Add an entry below with the same slug.
 *  Posts are sorted by date automatically (newest first).
 * ============================================================
 */
window.POSTS = [
  {
    slug: "clip-in-15-minutes",
    title: "Vision-Language Models in 15 Minutes: Zero-Shot Retrieval with CLIP",
    date: "2026-11-20",
    readingTime: "6 min read",
    summary: "How CLIP maps images and text into one embedding space, and how to build a tiny text-to-image search engine with a few lines of PyTorch.",
    tags: ["Vision-Language Models", "PyTorch", "Retrieval"]
  },
  {
    slug: "explainable-ai-saliency-maps",
    title: "Explainable AI Notes: What Saliency Maps Can (and Can't) Tell You",
    date: "2026-10-08",
    readingTime: "5 min read",
    summary: "A practical look at gradient-based saliency and Grad-CAM, plus the sanity checks every XAI practitioner should run before trusting a heatmap.",
    tags: ["Explainable AI", "Computer Vision"]
  },
  {
    slug: "mlops-checklist-for-researchers",
    title: "A Minimal MLOps Checklist for Research Projects",
    date: "2026-09-02",
    readingTime: "4 min read",
    summary: "Seeds, configs, experiment tracking and data versioning: the small habits that make research code reproducible without slowing you down.",
    tags: ["MLOps", "Teaching", "Reproducibility"]
  }
];
