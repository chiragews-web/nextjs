exports.handler = async (event, context) => {
  const { path } = event;
  console.log("Path:", path); // Log the requested path to see if it's correct

  // Redirect /services to the home page
  if (path === "/services/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/#services",
      },
    };
  }

  // Redirect /services/web-hosting to the home page
  if (path === "/services/web-hosting/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/",
      },
    };
  }

  // Redirect /services/seo to the home page
  if (path === "/services/seo/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/",
      },
    };
  }

  // Redirect /services/web-maintenance to the home page
  if (path === "/services/web-maintenance/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/",
      },
    };
  }

  // Redirect /services/learndash-development to the home page
  if (path === "/services/learndash-development/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/",
      },
    };
  }

  // Redirect /pricing/ to the home page
  if (path === "/pricing/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/",
      },
    };
  }

  // Redirect /services/ui-ux-development to /ui-ux-design-services
  if (path === "/services/ui-ux-development/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/ui-ux-design-services/",
      },
    };
  }

  // Redirect /services/wordpress-development to /wordpress-development-company
  if (path === "/services/wordpress-development/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/wordpress-development-company/",
      },
    };
  }

  // Redirect /services/web-development to /react-js-development-services
  if (path === "/services/web-development/") {
    return {
      statusCode: 301,
      headers: {
        Location: "/",
      },
    };
  }

  // Default return if no match
  // return {
  //   statusCode: 404,
  //   body: "Page not found.",
  // };
};
