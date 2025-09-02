    import type { Metadata } from "next";
    import "./globals.css";
    import { Providers } from "./providers";

    export const metadata: Metadata = {
      title: "Farcaster Next.js Mini App",
      description: "Base Mini App with Farcaster Integration",
    };

    export default function RootLayout({
      children,
    }: Readonly<{
      children: React.ReactNode;
    }>) {
      return (
        <html lang="en">
          <body>
            <Providers>{children}</Providers>
          </body>
        </html>
      );
    }
  