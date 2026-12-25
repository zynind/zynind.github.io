import "@fontsource/dela-gothic-one/latin-400.css";
import "@fontsource/zen-kaku-gothic-new/latin-400.css";
import "@fontsource/zen-kaku-gothic-new/latin-500.css";
import "@fontsource/zen-kaku-gothic-new/latin-700.css";
import "./globals.css";
import { motionCss, paletteCss } from "../lib/scene.mjs";

const title = "Muhammad Zainal Muttaqin, computer vision";
const description = "Computer vision research assistant in Indonesia. I detect and count oil palm fruit bunches, and you can try the detector in your browser.";

export const metadata = {
  metadataBase: new URL("https://zynind.github.io/"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Muhammad Zainal Muttaqin",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Illustration of a person photographing an oil palm, with the words: I teach phones to count palm fruit." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

const themeCss = `
:root{${paletteCss("day")}}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${paletteCss("night")}}}
:root[data-theme="dark"]{${paletteCss("night")}}
${motionCss}`;

// Apply the saved theme before first paint so the page does not flash.
const themeInit = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
