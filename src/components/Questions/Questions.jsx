
import React, { useState } from "react";
import "../../css/Questions.css";

const faqData = [
  {
    number: "01",
    title: "About IVF & The Process",
    questions: [
      {
        question: "What are the stages of IVF treatment?",
        answer:
          "IVF treatment generally includes an initial consultation, ovarian stimulation, egg retrieval, fertilization in the laboratory, embryo development and embryo transfer. Your doctor will guide you through each stage."
      },
      {
        question: "How long does it take to get pregnant with IVF?",
        answer:
          "A typical IVF cycle takes around 4 to 6 weeks from starting ovarian stimulation to embryo transfer. The complete timeline may vary depending on your treatment plan and medical condition."
      },
      {
        question: "How many IVF cycles are usually needed to get pregnant?",
        answer:
          "The number of IVF cycles varies from couple to couple. Some achieve pregnancy in their first cycle, while others may need additional cycles depending on age, fertility factors and treatment response."
      },
      {
        question: "How many visits are required for IVF treatment?",
        answer:
          "Several clinic visits are generally required for consultations, ultrasound monitoring, blood tests, egg retrieval and embryo transfer. Your doctor will provide a personalized visit schedule."
      },
      {
        question: "Does embryo transfer hurt?",
        answer:
          "Embryo transfer is generally a simple and minimally invasive procedure. Most women experience little or no discomfort, although mild cramping may sometimes occur."
      }
    ]
  },
  {
    number: "02",
    title: "IVF Safety & Success",
    questions: [
      {
        question: "Is IVF treatment safe?",
        answer:
          "IVF is an established fertility treatment and is generally safe when performed by qualified specialists. Like any medical procedure, it has potential risks that should be discussed with your doctor."
      },
      {
        question: "Are IVF babies normal?",
        answer:
          "Most children conceived through IVF develop normally, just like children conceived naturally. Your fertility specialist can discuss any individual risk factors."
      },
      {
        question: "Is IVF pregnancy easy?",
        answer:
          "IVF pregnancy is not necessarily easier than natural pregnancy. Some pregnancies require additional monitoring depending on the mother's health and individual circumstances."
      },
      {
        question: "Is IVF 100% successful?",
        answer:
          "No fertility treatment can guarantee 100% success. IVF success depends on several factors, including age, egg quality, sperm quality and the underlying cause of infertility."
      },
      {
        question: "What is the average success rate of IVF treatment?",
        answer:
          "IVF success rates vary based on age, fertility history, embryo quality and clinic-specific outcomes. Your specialist can explain the success rates relevant to your individual situation."
      }
    ]
  },
  {
    number: "03",
    title: "Cost & Booking",
    questions: [
      {
        question: "What is the cost of IVF treatment?",
        answer:
          "The cost of IVF depends on the treatment plan, medications, laboratory procedures and additional services required. Contact our clinic for a personalized cost estimate."
      },
      {
        question: "How do I book an appointment at your IVF center?",
        answer:
          "You can book an appointment by contacting our clinic through phone, WhatsApp or our website. Our team will help you schedule a consultation."
      },
      {
        question: "How do I book a consultation for IVF in Jaipur?",
        answer:
          "You can contact Ritu IVF in Jaipur to schedule an appointment with our fertility specialists. Our team will guide you through the consultation process."
      },
      {
        question: "Does IVF cost vary depending on the treatment?",
        answer:
          "Yes, IVF costs can vary depending on the type of treatment, medications, diagnostic tests and additional procedures recommended by your specialist."
      },
      {
        question: "Why is the cost of IVF different for each couple?",
        answer:
          "Every couple has different fertility needs. Age, medical history, medications, laboratory requirements and additional procedures can influence the overall treatment cost."
      }
    ]
  },
  {
    number: "04",
    title: "IVF Treatment in Jaipur",
    questions: [
      {
        question: "What does IVF treatment in Jaipur involve?",
        answer:
          "IVF treatment in Jaipur involves consultation, fertility evaluation, ovarian stimulation, egg retrieval, fertilization, embryo development and embryo transfer under specialist supervision."
      },
      {
        question: "How do I choose a fertility clinic in Jaipur?",
        answer:
          "Consider the qualifications of fertility specialists, laboratory facilities, treatment transparency, patient support, and clear communication about costs and treatment outcomes."
      },
      {
        question: "What should I look for in an IVF center in Jaipur?",
        answer:
          "Look for experienced fertility specialists, advanced laboratory facilities, transparent treatment plans, personalized care and proper patient support."
      },
      {
        question: "What fertility services are available in Jaipur?",
        answer:
          "Fertility services may include IVF, ICSI, IUI, egg freezing, genetic testing, male infertility evaluation and donor programs, depending on the clinic."
      },
      {
        question: "Is IVF treatment in Jaipur suitable for first-time patients?",
        answer:
          "Yes, first-time patients can explore IVF after a proper fertility evaluation. A specialist will help determine whether IVF or another fertility treatment is appropriate."
      }
    ]
  }
];

const FrequentlyAskedQuestions = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`;

    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <section className="faq-section">

      {/* FAQ Heading */}
      <div className="faq-header">

        <span className="faq-badge">
          <span className="faq-badge-dot"></span>
          Frequently Asked Questions
        </span>

        <h2>Frequently Asked Questions</h2>

        <p>
          Get answers to commonly asked questions about IVF treatment,
          fertility care, and treatment in Jaipur.
        </p>

      </div>

      {/* FAQ Categories */}
      <div className="faq-grid">

        {faqData.map((category, categoryIndex) => (

          <div className="faq-card" key={category.number}>

            {/* Category Header */}
            <div className="faq-card-header">

              <div className="faq-category-number">
                {category.number}
              </div>

              <div className="faq-category-info">
                <h3>{category.title}</h3>
                <p>5 common questions</p>
              </div>

            </div>

            {/* Questions */}
            <div className="faq-questions">

              {category.questions.map((item, questionIndex) => {

                const key = `${categoryIndex}-${questionIndex}`;
                const isOpen = !!openItems[key];

                return (
                  <div
                    className={`faq-item ${isOpen ? "active" : ""}`}
                    key={questionIndex}
                  >

                    <button
                      className="faq-question"
                      onClick={() =>
                        toggleQuestion(categoryIndex, questionIndex)
                      }
                      aria-expanded={isOpen}
                    >

                      <span>{item.question}</span>

                      <i
                        className={`fa-solid fa-chevron-down faq-arrow ${
                          isOpen ? "rotated" : ""
                        }`}
                      ></i>

                    </button>

                    {isOpen && (
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}

                  </div>
                );

              })}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default FrequentlyAskedQuestions;
