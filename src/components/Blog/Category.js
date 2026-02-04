// src/components/Blog/Category.js

import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useParams } from "next/navigation";
import useContentful from "../../useContentful";
import BlogCard from "./BlogCard";

function Category({ setCategoryMeta }) {
  const { categorySlug } = useParams();
  const { getBlogs, getCategories } = useContentful();
  const [blogs, setBlogs] = useState([]);
  const [category, setCategory] = useState(null);
  const [visible, setVisible] = useState(6);

  useEffect(() => {
    getBlogs().then((res) => {
      const filtered = res?.items.filter((blog) => {
        const categories = blog.fields.category || [];
        return categories.some((cat) => cat.fields.slug === categorySlug);
      });
      setBlogs(filtered);
    });

    getCategories().then((res) => {
      const selectedCategory = res.find(
        (cat) => cat.fields.slug === categorySlug,
      );
      setCategory(selectedCategory);

      if (selectedCategory && setCategoryMeta) {
        setCategoryMeta({
          title: selectedCategory.fields.title,
          categoryDescription:
            selectedCategory.fields.categoryDescription || "",
        });
      }
    });
  }, [categorySlug, getBlogs, getCategories, setCategoryMeta]);

  const getExcerpt = (description) => {
    if (!description) return "";
    const plainText = description?.content
      ?.map((node) => node.content?.map((c) => c.value).join(" "))
      .join(" ");
    return plainText?.slice(0, 120) + "...";
  };

  return (
    <>
      {category && (
        <section className="blog-banner-section">
          <Container>
            <Row className="main-title justify-content-between align-items-end">
              <Col lg={6}>
                <h1 className="page-title mb-0">{category.fields.title}</h1>
              </Col>
              <Col lg={6}>
                <div className="description">
                  {category?.fields?.categoryDescription &&
                    documentToReactComponents(
                      category.fields.categoryDescription,
                    )}
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      )}

      <section className="blog-section">
        <Container>
          <Row className="gx-2">
            {blogs.slice(0, visible).map((blog) => (
              <BlogCard blog={blog} getExcerpt={getExcerpt} showExcerpt />
            ))}
          </Row>

          {visible < blogs.length && (
            <div className="text-center mt-4">
              <Button onClick={() => setVisible((prev) => prev + 3)}>
                Load More
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

export default Category;
