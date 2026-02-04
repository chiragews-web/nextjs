"use client";

// src/components/Blog/RelatedBlog.js
import React, { useEffect, useState } from "react";
import { Container, Row } from "react-bootstrap";
import useContentful from "../../useContentful";
import BlogCard from "./BlogCard";

const RelatedBlog = ({ currentBlog }) => {
  const { getBlogs } = useContentful();
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  useEffect(() => {
    if (!currentBlog) return;

    getBlogs().then((res) => {
      if (!res?.items) return;

      const categories = currentBlog.fields.category || [];

      const filtered = res.items.filter((blog) => {
        if (blog.sys.id === currentBlog.sys.id) return false;
        const blogCategories = blog.fields.category || [];
        return blogCategories.some((cat) =>
          categories.some((c) => c.sys.id === cat.sys.id)
        );
      });

      setRelatedBlogs(filtered.slice(0, 3));
    });
  }, [currentBlog, getBlogs]);

  // âœ… Corrected helper
  const getExcerpt = (description) => {
    if (!description?.content) return "";
    const plainText = description.content
      .map((node) =>
        node.content ? node.content.map((c) => c.value || "").join(" ") : ""
      )
      .join(" ");
    return plainText.slice(0, 120) + "...";
  };

  if (!relatedBlogs.length) return null;

  return (
    <section className="related blog-section">
      <Container>
        <div className="main-title mb-32">
          <h2 className="mb-0">Related Posts</h2>
        </div>
        <Row className="gx-2">
          {relatedBlogs.map((blog) => (
            <BlogCard blog={blog} getExcerpt={getExcerpt} showExcerpt />
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default RelatedBlog;

