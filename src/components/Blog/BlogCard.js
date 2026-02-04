// src/components/Blog/BlogCard.js
import React from "react";
import { Col } from "react-bootstrap";
import Link from "next/link";

const BlogCard = ({ blog, getExcerpt, showExcerpt = true }) => {
  if (!blog) return null;

  const { title, description, date, image, slug } = blog.fields;

  // Format date (Jul 27, 2025)
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Get excerpt if enabled
  const excerpt =
    showExcerpt && getExcerpt && description ? getExcerpt(description) : "";

  return (
    <Col lg={4} md={6}>
      <div className="blog-card">
        {image?.fields?.file?.url && (
          <div className="blog-img">
            {/* <p>{category}</p> */}
            {/* Categories */}
            {/* {category &&
              category.length > 0 &&
              category.map((cat) => (
                <Link
                  key={cat.sys.id}
                  href={`/blog/${slug}`}
                  className="category-badge"
                >
                  {cat.fields.title}
                </Link>
              ))} */}
            <Link href={`/blog/${slug}`} className="blog-link">
              <img
                src={`https:${image.fields.file.url}`}
                alt={title}
                className="img-fluid"
              />
            </Link>
          </div>
        )}

        <div className="blog-content">
          <p className="blog-date text-blue">{formattedDate}</p>

          <h3>
            <Link href={`/blog/${slug}`} className="post-title">
              {title}
            </Link>
          </h3>

          {excerpt && (
            <div className="blog-desc">
              <p>{excerpt}</p>
            </div>
          )}

          <Link href={`/blog/${slug}`} className="link icon">
            View all{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="9"
              viewBox="0 0 15 9"
              fill="none"
            >
              <path
                d="M14.3536 4.85355C14.5488 4.65829 14.5488 4.34171 14.3536 4.14645L11.1716 0.964466C10.9763 0.769204 10.6597 0.769204 10.4645 0.964466C10.2692 1.15973 10.2692 1.47631 10.4645 1.67157L13.2929 4.5L10.4645 7.32843C10.2692 7.52369 10.2692 7.84027 10.4645 8.03553C10.6597 8.2308 10.9763 8.2308 11.1716 8.03553L14.3536 4.85355ZM0 4.5V5H14V4.5V4H0V4.5Z"
                fill="#508FFF"
              ></path>
            </svg>
          </Link>
        </div>
      </div>
    </Col>
  );
};

export default BlogCard;
