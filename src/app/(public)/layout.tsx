import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import "../globals.css";

export const dynamic = 'force-dynamic';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
