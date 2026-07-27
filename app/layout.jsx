import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
})

export const metadata = {
  title: "CarVerse",
  description: "Your automotive journey begins here",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <ClerkProvider>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>

          <Toaster richColors/>

          <footer className="bg-blue-50 py-12">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>
                © {new Date().getFullYear()} Carverse. All rights reserved.
              </p>
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}
