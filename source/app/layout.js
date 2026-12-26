import "@fontsource-variable/ysabeau-office/wght.css";
import "./globals.css";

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
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "One oil palm photographed from four sides, with its fruit bunches boxed." }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

// Apply the saved theme before first paint so the page does not flash.
const themeInit = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
