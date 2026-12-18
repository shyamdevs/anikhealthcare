
import React from "react";
import "../../css/treatments.css";


const treatments = [
  {
    icon: "🧪",
    title: "In Vitro Fertilization",
    description:
      "A complete IVF plan tailored to your unique fertility needs, backed by cutting edge technology.",
  },
  {
    icon: "🔬",
    title: "Genetic Testing",
    description:
      "We use advanced preimplantation genetic testing to select the healthiest embryos, improving your chances of success.",
  },
  {
    icon: "⚗",
    title: "Egg Freezing",
    description:
      "Preserve your ability to become a parent when the time is right, with our world class egg freezing methods.",
  },
  {
    icon: "💉",
    title: "Intrauterine Insemination",
    description:
      "A simple and non-surgical method where sperm is directly placed into the uterus during ovulation.",
  },
  {
    icon: "♡",
    title: "Male Fertility Treatment",
    description:
      "We offer complete testing and treatments for male infertility, including Micro-TESE and TESA.",
  },
  {
    icon: "♧",
    title: "Donor Programs",
    description:
      "Choose from carefully screened egg, sperm, or embryo donors to support your family-building journey.",
  },
];

const Treatments = () => {
  return (
    <section className="treatments-section">
      <div className="treatments-heading">
        <h2>
          Our Treatments - Get Best{" "}
          <span>IVF Treatment</span> In Jaipur
        </h2>
        <p>
          We offer a complete range of fertility solutions, with
          cutting-edge technology and personalized care at every
          step of the journey.
        </p>
      </div>

      <div className="treatments-grid">
        {treatments.map((item, index) => (
          <div className="treatment-card" key={index}>
            <div className="treatment-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Treatments;
