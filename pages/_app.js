import "./globals.css";

export default function App({ Component, pageProps }) {
  return (
    <div className="place-items-center items-center justify-items-center place-content-center content-center justify-content-center w-screen h-screen flex flex-col">
      <Component {...pageProps} />
    </div>
  );
}