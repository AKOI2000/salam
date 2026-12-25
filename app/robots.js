const PRIVATE_PATHS = ["/admin", "/admin/", "/login", "/api/"];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // Explicitly welcome AI search & citation bots to public portfolio content
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: ["/", "/about", "/portfolio", "/llms.txt"],
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: "https://www.moosalam.com/sitemap.xml",
    host: "https://www.moosalam.com",
  };
}
