const BlogPosts = [
  {
    id: 1,
    title: "Getting Started with Modern Web Development",
    excerpt:
      "Learn the fundamentals of building beautiful, responsive websites with the latest technologies and best practices.",
    author: "Sarah Johnson",
    date: "Jan 15, 2026",
    readTime: "5 min read",
    category: "Development",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: 2,
    title: "The Future of AI in Web Design",
    excerpt:
      "Exploring how artificial intelligence is revolutionizing the way we approach user experience and interface design.",
    author: "Michael Chen",
    date: "Jan 12, 2026",
    readTime: "8 min read",
    category: "AI & Design",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    id: 3,
    title: "Building Scalable React Applications",
    excerpt:
      "Best practices and architecture patterns for creating maintainable React apps that can grow with your business.",
    author: "Emily Rodriguez",
    date: "Jan 10, 2026",
    readTime: "12 min read",
    category: "React",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "CSS Grid vs Flexbox: When to Use Each",
    excerpt:
      "A comprehensive guide to understanding the differences and use cases for CSS Grid and Flexbox layouts.",
    author: "David Kim",
    date: "Jan 8, 2026",
    readTime: "6 min read",
    category: "CSS",
    image:
      "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "Optimizing Web Performance in 2026",
    excerpt:
      "Techniques and tools to ensure your website loads fast and provides an excellent user experience.",
    author: "Lisa Wang",
    date: "Jan 5, 2026",
    readTime: "10 min read",
    category: "Performance",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Understanding TypeScript Generics",
    excerpt:
      "Master TypeScript generics to write more flexible and reusable code with complete type safety.",
    author: "Alex Thompson",
    date: "Jan 3, 2026",
    readTime: "7 min read",
    category: "TypeScript",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=600&fit=crop",
  },
];

const categories = [
  "All",
  "Development",
  "AI & Design",
  "React",
  "CSS",
  "Performance",
  "TypeScript",
];

export { BlogPosts, categories };
