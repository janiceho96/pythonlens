import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PythonLens - Interactive Code Explainer & Runtime Visualizer",
  description: "Learn Python through line-by-line explanations, runtime stepping, variable state tracking, and control-flow diagrams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-900 text-slate-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
