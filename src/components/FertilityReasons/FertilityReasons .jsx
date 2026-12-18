
import React from "react";
import "../../css/FertilityReasons.css";


const reasons = [
  {
    number: "01",
    icon: "fa-calendar-days",
    title: "Trying for 12 Months, or 6 Months After Age 35",
    description:
      "If you are under 35 and have not conceived after a year of regular unprotected intercourse, it is time for a check-up. If you are 35 or older, see a specialist after 6 months. Over 40, see one straight away.",
  },
  {
    number: "02",
    icon: "fa-wave-square",
    title: "PCOS or Irregular Periods",
    description:
      "Irregular or absent periods often mean you are not ovulating every month. PCOS is the most common cause and usually responds well to treatment.",
  },
  {
    number: "03",
    icon: "fa-circle-dot",
    title: "Blocked Fallopian Tubes or Endometriosis",
    description:
      "Past pelvic infection, surgery or painful periods can point to tube damage or endometriosis. Both can stop the egg and sperm from meeting naturally.",
  },
  {
    number: "04",
    icon: "fa-microscope",
    title: "Low Sperm Count or Other Male Factor Problems",
    description:
      "About half of infertility cases involve the male partner. A simple semen test should be one of the first steps for every couple.",
  },
  {
    number: "05",
    icon: "fa-heart",
    title: "Repeated Miscarriages or Failed IVF Cycles",
    description:
      "Two or more miscarriages, or IVF cycles that did not work elsewhere, need a careful review of the cause before the next attempt.",
  },
];

const FertilityReasons = () => {
  return (
    <section className="fertility-section">

      <div className="fertility-header">
        <span className="fertility-badge">
          Early Care Matters
        </span>

        <h2>
          When Should You See a <span>Fertility</span>
          <br />
          <span>Specialist</span> in Jaipur?
        </h2>

        <p>
          Many couples wait too long before asking for help.
          Early infertility treatment in Jaipur gives you more
          options and often better results. Book a consultation
          if any of these apply to you.
        </p>
      </div>

      <div className="fertility-list">
        {reasons.map((item) => (
          <div className="fertility-card" key={item.number}>

            <div className="fertility-icon-area">

              <span className="fertility-number">
                {item.number}
              </span>

              <div className="fertility-icon">
                <i className={`fa-solid ${item.icon}`}></i>
              </div>

            </div>

            <div className="fertility-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default FertilityReasons;
