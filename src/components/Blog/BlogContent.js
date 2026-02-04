// src/components/Blog/BlogContent.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

const BlogContent = ({ blog }) => {
  if (!blog) return null;

  const { title, description, date, image } = blog.fields;

  // ✅ Format date like Jul 27, 2025
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // ✅ Extract H2 and H3 headings from description
  const getHeadings = (desc) => {
    if (!desc?.content) return [];
    let headings = [];

    desc.content.forEach((node, i) => {
      if (node.nodeType === "heading-2" || node.nodeType === "heading-3") {
        const text = node.content?.map((c) => c.value).join(" ") || "Heading";
        const id = `heading-${i}`;
        headings.push({ text, id, level: node.nodeType });
      }
    });

    return headings;
  };

  const headings = getHeadings(description);

  // ✅ Render nodes with IDs directly
  const options = {
    renderNode: {
      "heading-2": (node, children) => {
        const text = node.content?.map((c) => c.value).join(" ");
        const id = headings.find(
          (h) => h.text === text && h.level === "heading-2"
        )?.id;
        return <h2 id={id}>{children}</h2>;
      },
      "heading-3": (node, children) => {
        const text = node.content?.map((c) => c.value).join(" ");
        const id = headings.find(
          (h) => h.text === text && h.level === "heading-3"
        )?.id;
        return <h3 id={id}>{children}</h3>;
      },
    },
  };

  return (
    <section className="blog-detail-section">
      <Container>
        <div className="main-title">
          <p>{formattedDate}</p>
          <h1 className="mb-0">{title}</h1>
        </div>

        {image?.fields?.file?.url && (
          <div className="blog-img">
            <img
              src={`https:${image.fields.file.url}`}
              alt={title}
              className="img-fluid"
            />
          </div>
        )}

        <Row className="align-items-start">
          {/* ✅ Blog main content */}
          <Col lg={8}>
            <div className="content">
              {documentToReactComponents(description, options)}
            </div>
          </Col>

          {/* ✅ Sidebar */}
          <Col lg={4} className="sticky-scroll mt-lg-0 mt-4">
            <div className="sidebar">
              <div className="subscribe-block">
                <h4 className="mb-4">Subscribe to Our Blogs</h4>
                <form className="subscribe-form">
                  <div className="form-group mb-0">
                    <input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      className="form-control"
                    />
                    <input type="submit" className="button" value="Submit" />
                  </div>
                </form>
              </div>

              {/* ✅ Table of contents */}
              {headings.length > 0 && (
                <div className="table-content mt-4">
                  <h4 className="mb-32">Table of Contents</h4>
                  <ul className="toc-list">
                    {headings.map((h, i) => (
                      <li key={i} className={h.level}>
                        <a href={`#${h.id}`}>{h.text}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Col>
        </Row>
        <hr />
      </Container>
    </section>
  );
};

export default BlogContent;
