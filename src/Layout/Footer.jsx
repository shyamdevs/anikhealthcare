import React from "react";
import '/src/css/footer.css'

function Footer() {
  return (
    <footer className="footer">

      {/* ================= TOP BRAND SECTION ================= */}
      <section className="footer-heading">
        <span className="footer-badge">
          CENTER OF EXCELLENCE IN INFERTILITY & IVF
        </span>

        <h1>ARPIT MEDIWORLD</h1>

        <p>
          Led by Dr. Gunjan Agarwal with over two decades of clinical excellence.
          Powered by high-standard embryology labs and compassion-first patient protocols.
        </p>
      </section>


      {/* Red divider */}
      <div className="red-divider"></div>


      {/* ================= MAIN FOOTER ================= */}
      <section className="footer-main">

        {/* ---------- COMPANY ---------- */}
        <div className="footer-company">

          <div className="company-logo-wrapper">
            <div className="company-logo">
              iR
            </div>

            <div>
              <h2>ANIK HEALTHCARE</h2>
              <h3>SOLUTIONS PVT. LTD.</h3>
            </div>
          </div>

          <div className="association">
            ❤️ &nbsp; In Association with Arpit Mediworld
          </div>

          <p className="company-description">
            A premier reproductive medicine and IVF centre led by
            <strong> Dr. Gunjan Agarwal</strong>, offering comprehensive,
            compassionate fertility treatments with over 20 years
            of focused clinical experience.
          </p>

          <h4>CONNECT WITH US</h4>

          <div className="social-icons">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>

        </div>


        {/* ---------- SERVICES ---------- */}
        <div className="footer-links">

          <h2>OUR SERVICES</h2>

          <ul>
            <li>
              <a href="#">IVF Treatment</a>
            </li>

            <li>
              <a href="#">IUI (Intrauterine)</a>
            </li>

            <li>
              <a href="#">ICSI Procedures</a>
            </li>

            <li>
              <a href="#">PCOS & Hormonal Care</a>
            </li>

            <li>
              <a href="#">Specialist Consultation</a>
            </li>

            <li>
              <a href="#">Embryology & Cryo Care</a>
            </li>
          </ul>

        </div>


        {/* ---------- QUICK LINKS ---------- */}
        <div className="footer-links">

          <h2>QUICK LINKS</h2>

          <ul>
            <li>
              <a href="#">About the Doctor</a>
            </li>

            <li>
              <a href="#">Clinical Services</a>
            </li>

            <li>
              <a href="#">Why Choose Us</a>
            </li>

            <li>
              <a href="#">Success Stories</a>
            </li>

            <li>
              <a href="#">Book Appointment</a>
            </li>

            <li>
              <a href="#">Patient FAQs</a>
            </li>
          </ul>

        </div>


        {/* ---------- CONTACT ---------- */}
        <div className="footer-contact">

          <h2>CONTACT DETAILS</h2>

          <div className="appointment-box">

            <div className="phone-icon">
              ☎
            </div>

            <div>
              <span>HELPLINE & APPOINTMENTS</span>

              <strong>
                +91 96607 60713
                <b>|</b>
                +91 95212 07070
              </strong>
            </div>

          </div>


          <div className="contact-row">
            <span>✉</span>
            <p>ivf@anikhealthcare.com</p>
          </div>

          <div className="contact-row">
            <span>🌐</span>
            <p>anikhealthcare.com</p>
          </div>


          <div className="timing">

            <span>◷</span>

            <p>
              Mon – Sat: 9:30 AM – 7:00 PM
            </p>

            <small>
              Open Today
            </small>

          </div>

        </div>

      </section>


      {/* ================= CLINICAL CENTRE ================= */}
      <section className="clinical-section">

        {/* LEFT */}
        <div className="clinical-info">

          <h2>
            <span className="pin-icon">●</span>
            OUR CLINICAL CENTRE
          </h2>

          <div className="address">

            <h3>Arpit Mediworld</h3>

            <p>
              382, Rani Sati Nagar, Ajmer Road,<br />
              Jaipur, Rajasthan – 302019
            </p>

          </div>


          <div className="clinical-contact">

            <div>
              <span>✉</span>
              ivf@anikhealthcare.com
            </div>

            <div>
              <span>☎</span>
              +91 96607 60713
            </div>

          </div>


          <p className="landmark">
            <strong>Landmark:</strong> Located conveniently near Ajmer Road
            corridor with dedicated valet & patient assistance.
          </p>

        </div>


        {/* MAP */}
        <div className="map">

          <a
            href="https://www.google.com/maps/search/?api=1&query=Arpit+Mediworld+Jaipur"
            target="_blank"
            rel="noreferrer"
            className="map-button"
          >
            ↗ &nbsp; Open in Maps
          </a>


          <div className="north">
            N ▲
          </div>


          <div className="map-road road-one"></div>
          <div className="map-road road-two"></div>
          <div className="map-road road-three"></div>


          <div className="map-location">

            <div className="location-pin">
              ★
            </div>

            <div className="location-label">
              <strong>Arpit Mediworld</strong>
              <span>Jaipur Center</span>
            </div>

          </div>


          <span className="road-label">
            AJMER ROAD CORRIDOR
          </span>

        </div>

      </section>


      {/* ================= BOTTOM ================= */}
      <section className="footer-bottom">

        <p>
          © 2026 <strong>Anik Healthcare Solutions Pvt. Ltd.</strong>
          <span> & </span>
          <strong className="pink-text">Arpit Mediworld.</strong>
          {' '}All Rights Reserved.
        </p>


        <div className="bottom-links">

          <a href="#">Privacy Policy</a>

          <span>•</span>

          <a href="#">Terms of Service</a>

          <span>•</span>

          <a href="#">Medical Disclaimer</a>

          <span>•</span>

          <a href="#">Sitemap</a>

          <a
            href="#top"
            className="back-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth'
              })
            }
          >
            Back To Top ↑
          </a>

        </div>

      </section>

    </footer>
  )
}

export default Footer