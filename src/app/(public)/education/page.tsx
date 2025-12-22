import Link from "next/link";

export const dynamic = 'force-dynamic';

export default function EducationPage() {
  return (
    <>
      <section className="banner-area relative" id="home">
        <div className="overlay overlay-bg"></div>
        <div className="container">
          <div className="row d-flex align-items-center justify-content-center">
            <div className="about-content col-lg-12">
              <h1 className="text-white">Education</h1>
              <p className="text-white link-nav">
                <Link href="/">Home </Link>
                <span className="lnr lnr-arrow-right"></span>
                <Link href="/education"> Education</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sample-text-area">
        <div className="container">
          <h3 className="text-heading">Art Education Programs</h3>
          <p className="sample-text">
            Our museum offers a wide range of educational programs for all ages. From guided tours to hands-on workshops, we believe that art education is vital for fostering creativity and understanding in our community.
          </p>
          
          <div className="row mt-5">
              <div className="col-md-4">
                  <div className="single-defination">
                      <h4 className="mb-20">Schools</h4>
                      <p>Tailored tours and workshops for primary and secondary school groups, aligned with curriculum standards.</p>
                  </div>
              </div>
              <div className="col-md-4">
                  <div className="single-defination">
                      <h4 className="mb-20">Adults</h4>
                      <p>Evening lectures, art appreciation courses, and social events designed for lifelong learners.</p>
                  </div>
              </div>
              <div className="col-md-4">
                  <div className="single-defination">
                      <h4 className="mb-20">Community</h4>
                      <p>Open days, family weekends, and outreach programs bringing art to the wider community.</p>
                  </div>
              </div>
          </div>
        </div>
      </section>
    </>
  );
}
