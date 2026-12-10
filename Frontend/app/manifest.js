
export default function manifest() {
  return {
    name: "Cooking Master",
    short_name: "Cooking Master",
    description: "Discover delicious food recipes.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
