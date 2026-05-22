import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="place-items-center items-center justify-items-center place-content-center content-center justify-content-center w-screen h-screen flex flex-col">{children}</body>
    </html>
  );
}
