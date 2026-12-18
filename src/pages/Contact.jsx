
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        inquiry: "",
        subject: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setSubmitted(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.inquiry ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            return;
        }

        setSubmitted(true);
    };

    return (
        <div className="contact-page">

            {/* HERO */}
            <section className="contact-hero">
                <div className="contact-hero-content">
                    <span className="contact-eyebrow">WE'RE HERE TO HELP</span>

                    <h1>
                        Let's talk about
                        <span> what you need.</span>
                    </h1>

                    <p>
                        Questions about a purchase, selling your website, or need help?
                        Reach out to our team.
                    </p>

                    <div className="contact-hero-badges">
                        <span>✦ Buyer Support</span>
                        <span>✦ Seller Support</span>
                        <span>✦ Platform Assistance</span>
                    </div>
                </div>
            </section>

            {/* CONTACT MAIN */}
            <section className="contact-main">

                <div className="contact-layout">

                    {/* LEFT INFO */}
                    <div className="contact-info">

                        <span className="contact-section-label">
                            CONTACT SITЕMART
                        </span>

                        <h2>
                            We're just a
                            <span> message away.</span>
                        </h2>

                        <p className="contact-info-description">
                            Whether you're buying, selling, or simply exploring
                            SiteMart, we're happy to help you find the right answers.
                        </p>

                        <div className="contact-info-cards">

                            <div className="contact-info-card">
                                <div className="contact-info-icon">✉</div>

                                <div>
                                    <h3>Email Support</h3>
                                    <p>For questions and assistance</p>
                                    <a href="mailto:support@sitemart.com">
                                        support@sitemart.com
                                    </a>
                                </div>
                            </div>

                            <div className="contact-info-card">
                                <div className="contact-info-icon">◈</div>

                                <div>
                                    <h3>Buyer Assistance</h3>
                                    <p>
                                        Orders, purchases, delivery and website access.
                                    </p>
                                </div>
                            </div>

                            <div className="contact-info-card">
                                <div className="contact-info-icon">↗</div>

                                <div>
                                    <h3>Seller Assistance</h3>
                                    <p>
                                        Listings, commissions, uploads and earnings.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-info-bottom">
                            <div className="contact-info-bottom-icon">✦</div>
                            <div>
                                <h4>Need quick answers?</h4>
                                <p>
                                    Explore our guides to understand how SiteMart works.
                                </p>
                                <Link to="/how-it-works">Explore How It Works ↗</Link>
                            </div>
                        </div>
                    </div>

                    {/* FORM */}
                    <div className="contact-form-card">

                        {!submitted ? (
                            <>
                                <div className="contact-form-heading">
                                    <h2>Send us a message</h2>
                                    <p>Fill in the details below and let us know how we can help.</p>
                                </div>

                                <form onSubmit={handleSubmit} className="contact-form">

                                    <div className="contact-form-row">
                                        <div className="contact-input-group">
                                            <label htmlFor="contact-name">Full Name</label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                name="name"
                                                placeholder="Enter your full name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="contact-input-group">
                                            <label htmlFor="contact-email">Email Address</label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                name="email"
                                                placeholder="you@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="contact-input-group">
                                        <label htmlFor="contact-inquiry">Inquiry Type</label>

                                        <select
                                            id="contact-inquiry"
                                            name="inquiry"
                                            value={formData.inquiry}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select inquiry type</option>
                                            <option value="Buyer Support">Buyer Support</option>
                                            <option value="Seller Support">Seller Support</option>
                                            <option value="Payment & Orders">Payment & Orders</option>
                                            <option value="Technical Support">Technical Support</option>
                                            <option value="Account Issues">Account Issues</option>
                                            <option value="Partnership">Partnership</option>
                                            <option value="General Inquiry">General Inquiry</option>
                                        </select>
                                    </div>

                                    <div className="contact-input-group">
                                        <label htmlFor="contact-subject">Subject</label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            name="subject"
                                            placeholder="What is your message about?"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="contact-input-group">
                                        <label htmlFor="contact-message">Message</label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            placeholder="Tell us a little more about your question..."
                                            rows="5"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="contact-submit-btn">
                                        Send Message <span>↗</span>
                                    </button>

                                    <p className="contact-form-note">
                                        By submitting this form, you agree to contact SiteMart
                                        regarding your inquiry.
                                    </p>
                                </form>
                            </>
                        ) : (
                            <div className="contact-success">
                                <div className="contact-success-icon">✓</div>
                                <h2>Message prepared successfully!</h2>
                                <p>
                                    Your form has been validated. Actual message delivery
                                    will be enabled when SiteMart's backend is connected.
                                </p>
                                <button
                                    onClick={() => {
                                        setFormData({
                                            name: "",
                                            email: "",
                                            inquiry: "",
                                            subject: "",
                                            message: "",
                                        });
                                        setSubmitted(false);
                                    }}
                                >
                                    Send Another Message
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="contact-faq">
                <div className="contact-faq-heading">
                    <span className="contact-section-label">QUICK HELP</span>
                    <h2>Before you reach out</h2>
                    <p>Some common questions you might already have answers to.</p>
                </div>

                <div className="contact-faq-grid">

                    <div className="contact-faq-card">
                        <h3>How do I purchase a website?</h3>
                        <p>
                            Browse websites, open the website details page and follow
                            the purchase process.
                        </p>
                        <Link to="/how-it-works/buyers">Buyer Guide ↗</Link>
                    </div>

                    <div className="contact-faq-card">
                        <h3>How can I sell my website?</h3>
                        <p>
                            Create a seller account and list your ready-made website
                            through your developer dashboard.
                        </p>
                        <Link to="/how-it-works/developers">Seller Guide ↗</Link>
                    </div>

                    <div className="contact-faq-card">
                        <h3>What are the seller fees?</h3>
                        <p>
                            Learn about listing charges and the commission applicable
                            to successful sales.
                        </p>
                        <Link to="/pricing">View Pricing ↗</Link>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default Contact;
