// src/components/Blog/Blog.js
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import BlogCard from "./BlogCard";

const BlogList = ({
  blogs,
  visible,
  setVisible,
  selectedCategory,
  getExcerpt,
  pageData,
}) => {
  // Filter blogs if a category is selected
  const filteredBlogs = blogs.filter((blog) => {
    if (selectedCategory) {
      const blogCategories = blog.fields.category || [];
      return blogCategories.some(
        (category) => category.fields.slug === selectedCategory.fields.slug
      );
    }
    return true;
  });

  return (
    <>
      {/* Blog Banner Section */}
      {pageData && (
        <section className="blog-banner-section">
          <Container>
            <Row className="main-title justify-content-between align-items-end">
              <Col lg={6}>
                <h1 className="page-title mb-0">{pageData.heading}</h1>
              </Col>
              <Col lg={6}>
                <div className="description">
                  {documentToReactComponents(pageData.description)}
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      )}

      {/* Blog List */}
      <section className="blog-section">
        <Container>
          <Row className="gx-2">
            {filteredBlogs.slice(0, visible).map((blog) => (
              <BlogCard blog={blog} getExcerpt={getExcerpt} showExcerpt />
            ))}
          </Row>

          {visible < filteredBlogs.length && (
            <div className="text-center mt-5">
              <Button
                className="button"
                onClick={() => setVisible((prev) => prev + 6)}
              >
                Load More
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
};

export default BlogList;
