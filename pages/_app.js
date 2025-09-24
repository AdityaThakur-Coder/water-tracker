import "../styles/global.css";
import Header from "../components/Header";

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Header />
      <main className="container">
        <Component {...pageProps} />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Water Tracker · Demo
      </footer>
    </>
  );
}
