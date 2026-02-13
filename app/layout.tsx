import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ProductsProvider } from "@/context/ProductsContext";

export const metadata: Metadata = {
  title: "Nathi Salon Admin",
  description: "Salon product inventory management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ProductsProvider>
            {children}
          </ProductsProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
