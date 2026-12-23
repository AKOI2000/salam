export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/login", "/api/"],
    },
    sitemap: "https://www.moosalam.com/sitemap.xml",
    host: "https://www.moosalam.com",
  };
}
