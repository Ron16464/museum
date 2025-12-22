import Link from "next/link";

export const dynamic = 'force-dynamic';

export default function CookiesPage() {
  return (
    <>
      <section className="banner-area relative" id="home">
        <div className="overlay overlay-bg"></div>
        <div className="container">
          <div className="row d-flex align-items-center justify-content-center">
            <div className="about-content col-lg-12">
              <h1 className="text-white">Cookies Policy</h1>
              <p className="text-white link-nav">
                <Link href="/">Home </Link>
                <span className="lnr lnr-arrow-right"></span>
                <Link href="/cookies"> Cookies</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sample-text-area">
        <div className="container">
          <h3 className="text-heading">How We Use Cookies</h3>
          <p className="sample-text">
            This website uses cookies to enhance the user experience. By using our website, you agree to our use of cookies.
          </p>
          <p className="sample-text">
             We use cookies to analyze website traffic and optimize your website experience. By accepting our use of cookies, your data will be aggregated with all other user data.
          </p>
        </div>
      </section>
    </>
  );
}
