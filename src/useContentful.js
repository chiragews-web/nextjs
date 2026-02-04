"use client";

import { createClient } from "contentful";
import { useCallback } from "react";

const client = createClient({
  space:
    process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID ||
    process.env.REACT_APP_CONTENTFUL_SPACE_ID,
  accessToken:
    process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN ||
    process.env.REACT_APP_CONTENTFUL_ACCESS_TOKEN,
  environment:
    process.env.NEXT_PUBLIC_CONTENTFUL_ENVIRONMENT ||
    process.env.CONTENTFUL_ENVIRONMENT ||
    "Primary", // Ensure this matches Contentful environment
});

const useContentful = () => {
  // Local storage caching to reduce repeated API calls
  const cacheData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const fetchDataFromCache = (key) => {
    const cachedData = localStorage.getItem(key);
    return cachedData ? JSON.parse(cachedData) : null;
  };

  // Fetch home page data, using cache if available
  const getHome = useCallback(async () => {
    const cachedData = fetchDataFromCache("homePage");

    if (cachedData) return cachedData;

    try {
      const entries = await client.getEntries({
        content_type: "homePage",
        include: 2,
      });
      cacheData("homePage", entries);
      return entries;
    } catch (err) {
      console.error("Error fetching Home:", err);
      return [];
    }
  }, []);

  // Parallelize API calls for essential data (e.g., Home, Services, About)
  const fetchEssentialData = useCallback(async () => {
    try {
      const [homeData, servicesData, aboutData] = await Promise.all([
        client.getEntries({
          content_type: "homePage",
          include: 2,
        }),
        client.getEntries({
          content_type: "services",
          select: "fields",
          include: 1,
        }),
        client.getEntries({
          content_type: "aboutPage",
          select: "fields",
          include: 1,
        }),
      ]);

      // Caching essential data for better performance
      cacheData("homePage", homeData);
      cacheData("services", servicesData);
      cacheData("aboutPage", aboutData);

      return { homeData, servicesData, aboutData };
    } catch (err) {
      console.error("Error fetching essential data:", err);
      return { homeData: [], servicesData: [], aboutData: [] };
    }
  }, []);

  // Get services landing data with optional pagination or infinite scroll
  const getServicesLanding = useCallback(async (page = 1, limit = 5) => {
    try {
      const entries = await client.getEntries({
        content_type: "services",
        select: "fields",
        limit: limit,
        skip: (page - 1) * limit,
      });
      return entries;
    } catch (err) {
      console.error("Error fetching ServicesLanding:", err);
      return [];
    }
  }, []);

  // Lazy load more content (example with portfolio data)
  const getPortfolio = useCallback(async (page = 1, limit = 6) => {
    const cachedData = fetchDataFromCache("portfolioPage");
    if (cachedData) return cachedData;

    try {
      const entries = await client.getEntries({
        content_type: "portfolio",
        select: "fields",
        limit: limit,
        skip: (page - 1) * limit,
      });
      cacheData("portfolioPage", entries);
      return entries;
    } catch (err) {
      console.error("Error fetching Portfolio:", err);
      return [];
    }
  }, []);

  // Get individual service details based on slug
  const getServiceDetail = useCallback(async (slug) => {
    try {
      const entries = await client.getEntries({
        content_type: "serviceDetail",
        "fields.slug": slug,
        select: "fields",
      });
      return entries.items;
    } catch (err) {
      console.error("Error fetching ServiceDetail:", err);
      return [];
    }
  }, []);

  // Handling other types of pages like about, contact, etc.
  const getAbout = useCallback(async () => {
    const cachedData = fetchDataFromCache("aboutPage");
    if (cachedData) return cachedData;

    try {
      const entries = await client.getEntries({
        content_type: "aboutPage",
        select: "fields",
      });
      cacheData("aboutPage", entries);
      return entries;
    } catch (err) {
      console.error("Error fetching About:", err);
      return [];
    }
  }, []);

  const getContact = useCallback(async () => {
    const cachedData = fetchDataFromCache("contactPage");
    if (cachedData) return cachedData;

    try {
      const entries = await client.getEntries({
        content_type: "contactPage",
        select: "fields",
      });
      cacheData("contactPage", entries);
      return entries;
    } catch (err) {
      console.error("Error fetching Contact:", err);
      return [];
    }
  }, []);

  const getBlogs = useCallback(async () => {
    try {
      const entries = await client.getEntries({
        content_type: "blogPost",
        order: "-fields.date", // Order by latest
        select:
          "fields.title,fields.slug,fields.date,fields.image,fields.description",
        include: 1, // Include category references
      });
      return entries;
    } catch (err) {
      console.error("Error fetching Blogs:", err);
      return [];
    }
  }, []);

  const getIndustriesServe = useCallback(async () => {
    try {
      const entries = await client.getEntries({
        content_type: "industriesWeServe",
        select: "fields",
      });
      return entries;
    } catch (err) {
      console.error("Error fetching WhyChoose:", err);
    }
  }, []);

  const getPortfolioLandingPage = useCallback(async () => {
    try {
      const entries = await client.getEntries({
        content_type: "portfolioLandingPage",
        select: "fields",
        include: 4, // ðŸ‘ˆ MUST be 3 or higher (4 is safe)
      });
      // console.log("Portfolio Data: ", entries); // Add this line to log the data
      return entries;
    } catch (err) {
      console.error("Error fetching PortfolioLandingPage:", err);
    }
  }, []);

  // Example for lazy loading data for blog page
  const getBlogPageData = useCallback(async () => {
    const cachedData = fetchDataFromCache("blogPageData");
    if (cachedData) return cachedData;

    try {
      const entries = await client.getEntries({
        content_type: "blogPage",
        limit: 1,
      });
      cacheData("blogPageData", entries.items[0]);
      return entries.items[0];
    } catch (err) {
      console.error("Error fetching blog page data:", err);
      return {};
    }
  }, []);

  const getCategories = useCallback(async () => {
    try {
      const entries = await client.getEntries({
        content_type: "category",
        select: "fields",
        include: 1,
      });
      return entries.items || [];
    } catch (err) {
      console.error("Error fetching categories:", err);
      return [];
    }
  }, []);

  const getIndustryName = useCallback(async () => {
    try {
      // Fetch industry entries from Contentful
      const entries = await client.getEntries({
        content_type: "industryName", // Ensure this matches the Contentful model name
        select: "fields", // Only fetch fields data (avoid fetching metadata)
      });

      // Return the fetched industry entries
      return entries.items;
    } catch (err) {
      console.error("Error fetching industry names:", err);
      return []; // Return empty array in case of error
    }
  }, []);

  return {
    getHome,
    getServicesLanding,
    getServiceDetail,
    getAbout,
    getContact,
    getBlogs,
    getBlogPageData,
    getCategories,
    getPortfolio,
    fetchEssentialData,
    getIndustriesServe,
    getPortfolioLandingPage,
    industryName: getIndustryName,
  };
};

export default useContentful;

