
export default function robots() {
  const baseUrl = "https://cooking-master-ck.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard/",
        "/profile/",
        "/admin/",
        "/api/",
        "/login/",
        "/register/",
      ],
    },

    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
