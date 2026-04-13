import express, { json } from 'express';
import cors from 'cors';

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(json());

// Hardcoded blog posts
const blogPosts = {
  "first post": {
    title: "First Blog Post",
    description: "This is first post to test this SPA",
  },
  "second post": {
    title: "Second Blog Post",
    description: "This is second post to test this SPA",
  },
};


app.get('/api/posts', (req, res) => {
  const posts = Object.entries(blogPosts).map(([slug, post]) => ({
    slug,
    ...post
  }));
  res.json(posts);
});


app.get('/api/posts/:slug', (req, res) => {
  const { slug } = req.params;
  const post = blogPosts[slug];
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json({ slug, ...post });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});