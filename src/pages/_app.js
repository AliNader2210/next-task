import Navbar from "@/components/Navbar";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  if (Component.getLayout) {
    return Component.getLayout(<Component {...pageProps} />);
  }
  return (
    <div>
      <Navbar />
      <div className="w-4/6 m-auto py-10">
        <Component {...pageProps} />
      </div>
    </div>
  );
}
