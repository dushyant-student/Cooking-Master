import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AuthProvider } from "@/context/AuthProvider";
import SWRProvider from "@/components/providers/SWRProvider";
import Notify from "@/components/ToastMessage";



export const metadata = {
  metadataBase: new URL("https://cooking-master-ck.vercel.app"),

  title: {
    default: "Cooking Master | Discover Delicious Recipes",
    template: "%s | Cooking Master",
  },

  description:
    "Discover delicious recipes, explore food categories, and learn how to prepare tasty meals with Cooking Master.",

  applicationName: "Cooking Master",

  keywords: [
    "Cooking Master",
    "food recipes",
    "Indian recipes",
    "vegetarian recipes",
    "non vegetarian recipes",
    "easy cooking",
    "homemade food",
  ],

  authors: [{ name: "Cooking Master" }],

  creator: "Cooking Master",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Cooking Master | Discover Delicious Recipes",
    description:
      "Explore delicious homemade recipes and discover your next favourite meal.",
    url: "https://cooking-master-ck.vercel.app",
    siteName: "Cooking Master",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cooking Master Recipes",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Cooking Master",
    description: "Discover delicious recipes with Cooking Master.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col">
        <AuthProvider>
          <SWRProvider>
            {children}
            <Notify />
          </SWRProvider>
        </AuthProvider>
      </body>
    </html>
  );
}