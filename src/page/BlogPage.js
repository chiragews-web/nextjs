import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import useContentful from "../useContentful";
import BlogList from "../components/Blog/Blog"; // Import BlogList component

function BlogPage({ metaBlogs, descBlogs }) {
  const { getBlogs, getBlogPageData, getCategories } = useContentful();
  const [blogs, setBlogs] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [visible, setVisible] = useState(6);

  useEffect(() => {
    getBlogs().then((res) => res?.items && setBlogs(res.items));
    getBlogPageData().then((res) => res?.fields && setPageData(res.fields));
    getCategories().then((res) => res && setCategories(res));
  }, [getBlogs, getBlogPageData, getCategories]);

  // Handle category selection
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const getExcerpt = (description) => {
    if (!description) return "";
    const plainText = description?.content
      ?.map((node) => node.content?.map((c) => c.value).join(" "))
      .join(" ");
    return plainText?.slice(0, 120) + "...";
  };

  return (
    <>
      <Helmet bodyAttributes={{ class: "blog-page light-header" }}>
        <title>{metaBlogs}</title>
        <meta name="description" content={descBlogs} />
      </Helmet>

      <main className="site-main">
        {/* Pass pageData to BlogList */}
        <BlogList
          blogs={blogs}
          visible={visible}
          setVisible={setVisible}
          selectedCategory={selectedCategory}
          categories={categories}
          handleCategorySelect={handleCategorySelect}
          getExcerpt={getExcerpt}
          pageData={pageData} // Pass pageData for banner section
        />
      </main>
    </>
  );
}

export default BlogPage;
