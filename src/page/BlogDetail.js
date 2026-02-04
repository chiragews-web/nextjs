import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import useContentful from "../useContentful";
import BlogContent from "../components/Blog/BlogContent";
import RelatedBlog from "../components/Blog/RelatedBlog";

const BlogDetail = () => {
  const { slug } = useParams();
  const { getBlogs } = useContentful();
  const [blog, setBlog] = useState(null);

  // Default description (fallback if Contentful doesn't provide one)
  const defaultMetaDescription =
    "Read the latest insights and updates from Elite Web Solutions.";

  useEffect(() => {
    getBlogs().then((res) => {
      const selectedBlog = res?.items.find((item) => item.fields.slug === slug);
      setBlog(selectedBlog);
    });
  }, [slug, getBlogs]);

  if (!blog) return <div>Loading...</div>;

  const { title } = blog.fields;

  return (
    <main className="blog-detail-page">
      {/* ✅ Meta tags */}
      <Helmet bodyAttributes={{ class: "single-post light-header" }}>
        <title>{title} | Elite Web Solutions</title>
        <meta name="description" content={defaultMetaDescription} />
      </Helmet>

      <BlogContent blog={blog} />
      <RelatedBlog currentBlog={blog} />
    </main>
  );
};

export default BlogDetail;
