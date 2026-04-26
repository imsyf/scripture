import "../styles.css";
import { Footer } from "../components/footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <title>Scripture</title>
      <meta name="description" content="Learn to write foreign languages!" />
      <link rel="icon" type="image/png" href="/images/favicon.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Inter:wght@400;500;600&display=swap"
        precedence="font"
      />

      <div className="min-h-screen bg-beige text-ink font-sans selection:bg-clay/10">
        {children}
        <Footer />
      </div>
    </>
  );
}

export const getConfig = async () => ({
  render: "static",
});
