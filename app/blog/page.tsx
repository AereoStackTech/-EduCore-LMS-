import React from 'react';
import { listBlogPosts } from '@/lib/db';
import { BlogIndexView } from '@/components/blog-views';

export default async function BlogPage() {
  const posts = await listBlogPosts();
  return <BlogIndexView posts={posts} />;
}
