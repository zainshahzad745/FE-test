import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TalentVare - Find Your Dream Job",
  description:
    "Explore the latest job openings and apply for the best opportunities available today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
