import "./globals.css";
import "./city.css";
import "./story.css";
import "./reel.css";
import "./cuts.css";
import "./moon.css";
import "./cinema.css";
import config from "./metadata";
export const metadata = {
  metadataBase: new URL(config.url),
  title: {
    default: "Hafeez Shaik — Software Engineer",
    template: "%s | Hafeez Shaik",
  },
  description:
    "Full-stack software engineer in Hyderabad. Explore my work on Samsung publishing, AI tooling, Cloudflare migrations and the Evergent hackathon.",
  icons: { icon: "/mark.svg" },
  openGraph: { images: ["/hafeez-night.webp"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/heavy.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/title.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
