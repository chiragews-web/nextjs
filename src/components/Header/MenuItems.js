// src/components/header/MenuItems.js
// import menu_img from "../../assets/header/menu-img.png";
// import Folder from "../../assets/header/menu/folder.svg";
// import iso27001 from "../../assets/header/iso27001.svg";
// import iso9001 from "../../assets/header/iso9001.svg";
// import gdpr from "../../assets/header/gdpr.svg";
// import clutch from "../../assets/header/clutch.svg";
// import teams from "../../assets/header/teams.svg";
// import email from "../../assets/header/email_icon.svg";
// import Learndash from "../../assets/header/menu/learndash.svg";
// import CMS from "../../assets/header/menu/CMS.svg";
// import Wordpress from "../../assets/header/menu/Wordpress.svg";
// import Hire from "../../assets/header/menu/Hire.svg";
// import SEO from "../../assets/header/menu/SEO.svg";
// import Web_App from "../../assets/header/menu/Web-App.svg";
// import UI_UX from "../../assets/header/menu/Web-App.svg";

// const CTA = {
//   text: "Looking for something custom in LearnDash? Let’s make it real.",
//   button: "Schedule a Consultation",
//   url: "/contact/",
//   image: menu_img,
// };

export const MenuItems = [
  { title: "Home", url: "/", cName: "nav-links" },
  {
    title: "About Us",
    url: "/about-us",
    cName: "nav-links",
    // type: "mega-about",
    // mega: {
    //   hero: {
    //     heading:
    //       "We Manage <span>Your Online Presence</span>, So You Can Manage Your Business.",
    //     badges: [
    //       {
    //         caption: "Security in Accordance to",
    //         logo: iso27001,
    //       },
    //       {
    //         caption: "Quality in Accordance to",
    //         logo: iso9001,
    //       },
    //       { caption: "100%", logo: gdpr },
    //       {
    //         caption: "Reviewed on",
    //         logo: clutch,
    //       },
    //     ],
    //   },
    //   cols: [
    //     {
    //       heading: "ABOUT",
    //       links: [
    //         { title: "Our company", url: "/about-us/" },
    //         { title: "Who We Are?", url: "/about-us/who-we-are/" },
    //         {
    //           title: "Client Testimonials",
    //           url: "/about-us/client-testimonials/",
    //         },
    //         { title: "Careers", url: "/about-us/careers/" },
    //       ],
    //     },
    //     {
    //       heading: "RESOURCES",
    //       links: [
    //         { title: "Blogs", url: "/blog/" },
    //         { title: "Articles", url: "/articles/" },
    //         { title: "Newsletters", url: "/newsletters/" },
    //         { title: "FAQs", url: "/faqs/" },
    //       ],
    //     },
    //   ],
    //   ctas: [
    //     {
    //       title: "Teams",
    //       text: "biz.ews",
    //       href: "https://teams.microsoft.com",
    //       icon: teams,
    //       class: "teams",
    //     },
    //     {
    //       title: "Email Us",
    //       text: "Click Here",
    //       href: "mailto:contact@elitewebsolutions.co",
    //       icon: email,
    //       class: "email",
    //     },
    //   ],
    // },
  },
  {
    title: "Services",
    url: "#",
    cName: "nav-links",
    type: "mega-services",
    sMenu: [
      {
        title: "WordPress Development",
        url: "/wordpress-development-company/",
      },
      {
        title: "React JS Development",
        url: "/react-js-development-services/",
      },
      {
        title: "UI UX Design",
        url: "/ui-ux-design-services/",
      },
      {
        title: "WooCommerce Development",
        url: "/woocommerce-development-services/",
      },
      {
        title: "Webflow Development",
        url: "/webflow-development-services/",
      },
      {
        title: "Wix Development",
        url: "/wix-development-services/",
      },
      {
        title: "Shopify Development",
        url: "/shopify-development-services/",
      },
      {
        title: "LMS Development",
        url: "/lms-development-company/",
      },
      {
        title: "React Native Development",
        url: "/react-native-development-services/",
      },
      {
        title: "Node.js Development",
        url: "/node-js-development-services/",
      },
    ],
    // sMenu: [
    //   {
    //     title: "Learndash LMS Development",
    //     description: "Build powerful and customized e-learning platforms",
    //     icon: Learndash,
    //     url: "",
    //     cName: "nav-links",
    //     children: {
    //       links: [
    //         {
    //           title: "LearnDash Maintenance & Support",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-maintenance/",
    //         },
    //         {
    //           title: "Migrate to LearnDash",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-migrate/",
    //         },
    //         {
    //           title: "BuddyBoss Developer",
    //           description:
    //             "Create responsive, modern, and optimized WordPress websites",
    //           icon: Folder,
    //           url: "/services/buddyboss-developer/",
    //         },
    //         {
    //           title: "Membership",
    //           description: "Access skilled developers for your business needs",
    //           icon: Folder,
    //           url: "/services/membership/",
    //         },
    //         {
    //           title: "Gamification",
    //           description:
    //             "Improve search visibility, rankings, and online growth",
    //           icon: Folder,
    //           url: "/services/gamification/",
    //         },
    //         {
    //           title: "Elementor LearnDash",
    //           description:
    //             "Develop secure, scalable, and high-performing web applications",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //         {
    //           title: "LearnDash Add-on Configuration",
    //           description:
    //             "Design intuitive, engaging, and user-friendly digital experiences",
    //           icon: Folder,
    //           url: "/services/learndash-addons/",
    //         },
    //       ],
    //       cta: CTA,
    //     },
    //   },

    //   {
    //     title: "Content Management System (CMS)",
    //     description: "Simplify content creation, management, and publishing",
    //     icon: CMS,
    //     url: "",
    //     cName: "nav-links",
    //     children: {
    //       links: [
    //         {
    //           title: "Webflow CMS Management",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-maintenance/",
    //         },
    //         {
    //           title: "Wix CMS Management",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-migrate/",
    //         },
    //         {
    //           title: "Shopify CMSxManagement",
    //           description:
    //             "Create responsive, modern, and optimized WordPress websites",
    //           icon: Folder,
    //           url: "/services/buddyboss-developer/",
    //         },
    //         {
    //           title: "Headless CMS development services",
    //           description: "Access skilled developers for your business needs",
    //           icon: Folder,
    //           url: "/services/membership/",
    //         },
    //         {
    //           title: "WordPress Development Agency",
    //           description:
    //             "Improve search visibility, rankings, and online growth",
    //           icon: Folder,
    //           url: "/services/gamification/",
    //         },
    //         {
    //           title: "WooCommerce Development Agency",
    //           description:
    //             "Develop secure, scalable, and high-performing web applications",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //       ],
    //       cta: CTA,
    //     },
    //   },
    //   {
    //     title: "WordPress Development",
    //     description:
    //       "Create responsive, modern, and optimized WordPress websites",
    //     icon: Wordpress,
    //     url: "",
    //     cName: "nav-links",
    //     children: {
    //       links: [
    //         {
    //           title: "WooCommerce",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-maintenance/",
    //         },
    //         {
    //           title: "WordPress Plugins Development",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-migrate/",
    //         },
    //         {
    //           title: "Custom WordPress Theme Development",
    //           description:
    //             "Create responsive, modern, and optimized WordPress websites",
    //           icon: Folder,
    //           url: "/services/buddyboss-developer/",
    //         },
    //         {
    //           title: "WordPress Payment Gateway",
    //           description: "Access skilled developers for your business needs",
    //           icon: Folder,
    //           url: "/services/membership/",
    //         },
    //         {
    //           title: "Custom Wordpress",
    //           description:
    //             "Improve search visibility, rankings, and online growth",
    //           icon: Folder,
    //           url: "/services/gamification/",
    //         },
    //         {
    //           title: "Elementor LearnDash",
    //           description:
    //             "Develop secure, scalable, and high-performing web applications",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //         {
    //           title: "LearnDash Add-on Configuration",
    //           description:
    //             "Design intuitive, engaging, and user-friendly digital experiences",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //         {
    //           title: "LearnDash Add-on Configuration",
    //           description:
    //             "Design intuitive, engaging, and user-friendly digital experiences",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //       ],
    //       cta: CTA,
    //     },
    //   },
    //   {
    //     title: "Hire Dedicated Developer ",
    //     description: "Access skilled developers for your business needs",
    //     icon: Hire,
    //     url: "",
    //     cName: "nav-links",
    //     children: {
    //       links: [
    //         {
    //           title: "Hire PHP Developers",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-maintenance/",
    //         },
    //         {
    //           title: "Hire Laravel Developers",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-migrate/",
    //         },
    //         {
    //           title: "Hire ReactJS Developers",
    //           description:
    //             "Create responsive, modern, and optimized WordPress websites",
    //           icon: Folder,
    //           url: "/services/buddyboss-developer/",
    //         },
    //         {
    //           title: "Hire WordPress Developers",
    //           description: "Access skilled developers for your business needs",
    //           icon: Folder,
    //           url: "/services/membership/",
    //         },
    //         {
    //           title: "Hire Shopify Developers",
    //           description:
    //             "Improve search visibility, rankings, and online growth",
    //           icon: Folder,
    //           url: "/services/gamification/",
    //         },
    //         {
    //           title: "Hire MERN Stack Developers",
    //           description:
    //             "Develop secure, scalable, and high-performing web applications",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //         {
    //           title: "Hire MEAN Stack Developers",
    //           description:
    //             "Design intuitive, engaging, and user-friendly digital experiences",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //         {
    //           title: "Hire Webflow Developers",
    //           description:
    //             "Design intuitive, engaging, and user-friendly digital experiences",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //       ],
    //       cta: CTA,
    //     },
    //   },
    //   {
    //     title: "Search Engine Optimization (SEO)",
    //     description: "Improve search visibility, rankings, and online growth",
    //     icon: SEO,
    //     url: "",
    //     cName: "nav-links",
    //     children: {
    //       links: [
    //         {
    //           title: "Keyword Research",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-maintenance/",
    //         },
    //         {
    //           title: "Local SEO",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-migrate/",
    //         },
    //         {
    //           title: "On Page SEO",
    //           description:
    //             "Create responsive, modern, and optimized WordPress websites",
    //           icon: Folder,
    //           url: "/services/buddyboss-developer/",
    //         },
    //         {
    //           title: "Off Page SEO ",
    //           description: "Access skilled developers for your business needs",
    //           icon: Folder,
    //           url: "/services/membership/",
    //         },
    //         {
    //           title: "Technical SEO",
    //           description:
    //             "Improve search visibility, rankings, and online growth",
    //           icon: Folder,
    //           url: "/services/gamification/",
    //         },
    //         {
    //           title: "SEO Audit",
    //           description:
    //             "Develop secure, scalable, and high-performing web applications",
    //           icon: Folder,
    //           url: "/services/elementor-learndash/",
    //         },
    //       ],
    //       cta: CTA,
    //     },
    //   },
    //   {
    //     title: "Web App Development",
    //     description:
    //       "Develop secure, scalable, and high-performing web applications",
    //     icon: Web_App,
    //     url: "",
    //     cName: "nav-links",
    //     children: {
    //       links: [
    //         {
    //           title: "Hire Node JS Developers",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-maintenance/",
    //         },
    //         {
    //           title: "Hire Laravel Developers",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-migrate/",
    //         },
    //         {
    //           title: "Hire ASP.NET Developers",
    //           description:
    //             "Create responsive, modern, and optimized WordPress websites",
    //           icon: Folder,
    //           url: "/services/buddyboss-developer/",
    //         },
    //         {
    //           title: "Hire .NET Core Developers",
    //           description: "Access skilled developers for your business needs",
    //           icon: Folder,
    //           url: "/services/membership/",
    //         },
    //         {
    //           title: "Hire PHP Developers",
    //           description:
    //             "Improve search visibility, rankings, and online growth",
    //           icon: Folder,
    //           url: "/services/gamification/",
    //         },
    //       ],
    //       cta: CTA,
    //     },
    //   },
    //   {
    //     title: "UI UX Design",
    //     description:
    //       "Develop secure, scalable, and high-performing web applications",
    //     icon: UI_UX,
    //     url: "",
    //     cName: "nav-links",
    //     children: {
    //       links: [
    //         {
    //           title: "Hire PHP Developers",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-maintenance/",
    //         },
    //         {
    //           title: "Hire Laravel Developers",
    //           description:
    //             "Simplify content creation, management, and publishing",
    //           icon: Folder,
    //           url: "/services/learndash-migrate/",
    //         },
    //         {
    //           title: "Hire ReactJS Developers",
    //           description:
    //             "Create responsive, modern, and optimized WordPress websites",
    //           icon: Folder,
    //           url: "/services/buddyboss-developer/",
    //         },
    //         {
    //           title: "Hire PHP Developers",
    //           description: "Access skilled developers for your business needs",
    //           icon: Folder,
    //           url: "/services/membership/",
    //         },
    //       ],
    //       cta: CTA,
    //     },
    //   },
    // ],
  },
  { title: "Our Process", url: "/#our-process", cName: "nav-links" },
  { title: "Portfolio", url: "/portfolio", cName: "nav-links" },

  // { title: "Blogs", url: "/blog/", cName: "nav-links d-none" },
  // { title: "Our Projects", url: "/portfolio/", cName: "nav-links d-none" },
  // {
  //   title: "Industries",
  //   url: "/industries/",
  //   cName: "nav-links",
  //   type: "mega-industries", // ⬅ special renderer
  //   mega: {
  //     hero: {
  //       heading:
  //         "Your Trusted Partner in Web Transformation Across 40+ Industries Globally.",
  //       button: {
  //         text: "Schedule a Consultation",
  //         url: "/contact/",
  //       },
  //       menutitle: "INDUSTRIES WE SERVE",
  //     },
  //     industriesLinks: [
  //       { title: "Education", url: "#" },
  //       { title: "Crypto", url: "#" },
  //       { title: "Retail", url: "#" },
  //       { title: "HR & Recruitment", url: "#" },
  //       { title: "Manufacturing", url: "#" },
  //       { title: "Law-and-order", url: "#" },
  //       { title: "Charity", url: "#" },
  //       { title: "Automotive", url: "#" },
  //       { title: "Fintech", url: "#" },
  //       { title: "Entertainment", url: "#" },
  //       { title: "Fishing App", url: "#" },
  //       { title: "Sports & Fitness", url: "#" },
  //       { title: "Real-estate", url: "#" },
  //       { title: "Logistics", url: "#" },
  //       { title: "Supply Chain", url: "#" },
  //       { title: "Home Services", url: "#" },
  //       { title: "E-commerce", url: "#" },
  //       { title: "Non-profit", url: "#" },
  //       { title: "Dating App", url: "#" },
  //       { title: "Event Management", url: "#" },
  //       { title: "Transportation", url: "#" },
  //       { title: "Digital-industry", url: "#" },
  //       { title: "Restaurant", url: "#" },
  //       { title: "Insurance", url: "#" },
  //       { title: "Energy", url: "#" },
  //       { title: "Venture-capital", url: "#" },
  //       { title: "Social Networking", url: "#" },
  //       { title: "Gaming & Esports", url: "#" },
  //       { title: "Oil-and-gas", url: "#" },
  //       { title: "Roofing", url: "#" },
  //       { title: "Travel & Tourism", url: "#" },
  //       { title: "Marketplace Platforms", url: "#" },
  //       { title: "Healthcare", url: "#" },
  //       { title: "Shutters", url: "#" },
  //       { title: "Fashion App", url: "#" },
  //       { title: "Pet Care & Animal Services", url: "#" },
  //       { title: "Agriculture", url: "#" },
  //       { title: "EV", url: "#" },
  //       { title: "Legal Services", url: "#" },
  //       { title: "Music & Streaming Platforms", url: "#" },
  //       { title: "Travel", url: "#" },
  //       { title: "Construction", url: "#" },
  //       { title: "SaaS", url: "#" },
  //       { title: "EdTech (Educational Technology)", url: "#" },
  //       { title: "Cyber-security", url: "#" },
  //       { title: "Chatting", url: "#" },
  //       { title: "AdTech & MarTech", url: "#" },
  //       { title: "Got Something Else?", url: "#" },
  //     ],
  //   },
  // },

  // { title: "Technologies", url: "/technologies/", cName: "nav-links d-none" },
  // {
  //   title: "Hire Developers",
  //   url: "/contact/",
  //   cName: "nav-links",
  // },
];
