
import React from "react";
import "../../css/fertilityservice.css"


const FertilityServices = () => {

  const services = [
    {
      title: "IUI (Intrauterine Insemination)",
      icon: "fa-face-smile",
      description:
        "Affordable and minimally invasive option ideal for couples with mild fertility challenges.",
      features: [
        "Initial consultation & fertility assessment",
        "Ovulation induction & follicular monitoring",
        "Semen preparation",
        "IUI procedure",
        "Post-IUI support & follow-up",
      ],
      note:
        "Recommended for couples with unexplained infertility, mild male factor, or ovulation issues.",
      popular: false,
    },
    {
      title: "IVF (In Vitro Fertilization)",
      icon: "fa-vial",
      description:
        "Comprehensive, customized IVF treatments designed for successful outcomes.",
      features: [
        "Standard IVF cycle",
        "Advanced stimulation protocols",
        "Egg retrieval & fertilization",
        "Fresh/Frozen embryo transfer",
        "Pregnancy testing",
        "Optional embryo freezing",
      ],
      premiumTitle: "Premium Features:",
      premium: [
        "Genetic testing (PGT-A)",
        "Donor egg IVF",
        "Embryo freezing for 1 year",
        "Priority consultation & follow-up",
      ],
      note:
        "Tailored for complex fertility cases, PCOS, endometriosis, low ovarian reserve, or male infertility.",
      popular: true,
    },
    {
      title: "Genetic Testing & Advanced Diagnostics",
      icon: "fa-dna",
      description:
        "Empowering couples with informed reproductive decisions.",
      features: [
        "PGT-A (Preimplantation Genetic Testing for Aneuploidies)",
        "PGT-M (Monogenic disorder screening)",
        "Recurrent pregnancy loss panel",
        "Carrier screening",
        "Sperm DNA fragmentation test",
        "Endometrial receptivity array (ERA)",
      ],
      note:
        "Ideal for couples with recurrent IVF failures, miscarriages, or known genetic conditions.",
      popular: false,
    },
  ];

  const whatsappLink =
    "https://wa.me/919660760713 ?text=Hello%2C%20I%20want%20to%20know%20about%20your%20fertility%20services.";

  return (
    <section className="fertility-services">

      {/* Top Heading */}
      <div className="services-intro">
        <h2>
          <span>IVF Center In Jaipur</span> With High Success Rate
        </h2>

        <p>
          Ritu IVF is the best IVF center in Jaipur backed by 16+
          years of experience in advanced fertility treatments.
          Our IVF hospital in Jaipur offers comprehensive fertility
          solutions including IVF treatment, ICSI, IUI, and egg
          freezing with 24/7 patient care and support to ensure
          your comfort throughout your fertility journey.
        </p>
      </div>

      {/* Services Heading */}
      <div className="services-heading">

        <span className="services-badge">
          Our Fertility Services
        </span>

        <h2>
          <span>Fertility Services</span> at RITU IVF
        </h2>

        <p>
          We believe everyone deserves access to quality fertility
          care. Our transparent pricing and flexible treatment
          options make your fertility journey more accessible.
          See our <strong>IVF cost</strong> details.
        </p>

      </div>

      {/* Service Cards */}
      <div className="services-grid">

        {services.map((service, index) => (

          <div
            className={`service-card ${
              service.popular ? "popular-card" : ""
            }`}
            key={index}
          >

            {/* Popular Badge */}
            {service.popular && (
              <div className="popular-badge">
                Most Popular
              </div>
            )}

            <div className="service-card-inner">

              {/* Card Title */}
              <div className="service-title">

                <h3>{service.title}</h3>

                <i className={`fa-solid ${service.icon}`}></i>

              </div>

              {/* Description */}
              <p className="service-description">
                {service.description}
              </p>

              {/* Features */}
              <ul className="service-features">

                {service.features.map((feature, i) => (
                  <li key={i}>
                    <i className="fa-solid fa-check"></i>
                    <span>{feature}</span>
                  </li>
                ))}

              </ul>

              {/* Premium Features */}
              {service.premium && (
                <div className="premium-features">

                  <h4>{service.premiumTitle}</h4>

                  <ul className="service-features">

                    {service.premium.map((feature, i) => (
                      <li key={i}>
                        <i className="fa-solid fa-check"></i>
                        <span>{feature}</span>
                      </li>
                    ))}

                  </ul>

                </div>
              )}

              {/* Note */}
              <div className="service-note">

                <i className="fa-solid fa-house"></i>

                <p>{service.note}</p>

              </div>

              {/* WhatsApp Button */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-button"
              >
                <i className="fa-regular fa-message"></i>
                Chat with us on WhatsApp
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default FertilityServices;
