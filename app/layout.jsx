import "./globals.css";

export const metadata = {
  title: "Kotlin Practice Quiz",
  description: "100 beginner Kotlin questions — practice the fundamentals.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased text-slate-900">{children}</body>
    </html>
  );
}
