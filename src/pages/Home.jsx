import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero card">
      <h1>Texity Technology Pvt Ltd</h1>
      <p className="lead">
        We design and build food delivery and ecommerce applications for
        businesses in India.
      </p>
      <p>
        Texity Technology is a Pune-based software company. We help restaurants,
        grocers, and local stores take orders online, manage catalogues, accept
        payments, and notify customers.
      </p>
      <p>
        Looking for company details? See <Link to="/about">About</Link>. For
        Google Play and App Store listings, use our{" "}
        <Link to="/privacy">Privacy Policy</Link> and{" "}
        <Link to="/terms">Terms of Use</Link>.
      </p>
    </section>
  );
}