
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/FAQ.css";

const faqData = [
    {
        question: "What is SiteMart?",
        answer:
            "SiteMart is a marketplace where you can discover, preview and purchase ready-made websites for your next project or business.",
    },
    {
        question: "How can I purchase a website?",
        answer:
            "Browse websites, choose the one you like, preview its details and complete the purchase to get access to your website files.",
    },
    {
        question: "Can I sell my websites on SiteMart?",
        answer:
            "Yes! Developers can create an account, upload their websites and list them on SiteMart to reach buyers worldwide.",
    },
    {
        question: "Is the first website listing free?",
        answer:
            "Yes, your first website listing is free. Additional listings may require a listing fee as per SiteMart's pricing policy.",
    },
    {
        question: "How much commission does SiteMart charge?",
        answer:
            "SiteMart charges a 10% commission on successful website sales.",
    },
    {
        question: "What do I receive after purchasing a website?",
        answer:
            "After a successful purchase, you will receive access to the purchased website files and the deliverables specified in the listing.",
    },
];

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section">
            <div className="faq-container">
                <div className="faq-header">
                    <span className="faq-label">FAQ</span>
                    <h2>
                        Got Questions?
                        <br />
                        <span>We've Got Answers.</span>
                    </h2>
                    <p>
                        Everything you need to know about buying and selling
                        websites on SiteMart.
                    </p>
                </div>

                <div className="faq-list">
                    {faqData.map((faq, index) => (
                        <div
                            className={`faq-item ${activeIndex === index ? "faq-active" : ""
                                }`}
                            key={index}
                        >
                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                            >
                                <span>{faq.question}</span>

                                <span className="faq-icon">
                                    {activeIndex === index ? "−" : "+"}
                                </span>
                            </button>

                            <div
                                className={`faq-answer ${activeIndex === index ? "faq-answer-open" : ""
                                    }`}
                            >
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="faq-bottom">
                    <p>Still have questions?</p>
                    <Link to="/signup">Join SiteMart <span>↗</span></Link>
                </div>
            </div>
        </section>
    );
}

export default FAQ;
