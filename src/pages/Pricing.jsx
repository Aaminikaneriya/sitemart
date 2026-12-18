
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Pricing.css";

function Pricing() {
    const [salePrice, setSalePrice] = useState(1000);
    const commission = salePrice * 0.10;
    const earnings = salePrice - commission;

    const faqs = [
        {
            question: "Is my first website listing free?",
            answer:
                "Yes! Your first website listing on SiteMart is completely free.",
        },
        {
            question: "What is the fee for additional listings?",
            answer:
                "Additional website listings currently cost ₹299 per listing.",
        },
        {
            question: "How much commission does SiteMart charge?",
            answer:
                "SiteMart charges a 10% commission only when your website is successfully sold.",
        },
        {
            question: "Do I pay commission if my website doesn't sell?",
            answer:
                "No. The 10% commission applies only to successful website sales.",
        },
        {
            question: "Can buyers pay in different currencies?",
            answer:
                "SiteMart is designed for an international marketplace. Currency and payment options will depend on the payment system supported on the platform.",
        },
    ];

    return (
        <div className="pricing-page">
            {/* HERO */}
            <section className="pricing-hero">
                <span className="pricing-eyebrow">SIMPLE & TRANSPARENT</span>

                <h1>
                    Sell websites.
                    <br />
                    <span>Keep more of what you earn.</span>
                </h1>

                <p>
                    Start selling your websites without upfront listing costs.
                    Simple fees, transparent pricing, and no hidden charges.
                </p>

                <Link to="/signup" className="pricing-hero-btn">
                    Start Selling <span>↗</span>
                </Link>
            </section>

            {/* PRICING CARDS */}
            <section className="pricing-plans">
                <div className="pricing-section-heading">
                    <span>DEVELOPER FEES</span>
                    <h2>Pricing that makes sense.</h2>
                    <p>Only pay when you list more or make a successful sale.</p>
                </div>

                <div className="pricing-card-grid">
                    {/* FREE LISTING */}
                    <div className="pricing-card">
                        <div className="pricing-card-top">
                            <span className="pricing-card-label">GET STARTED</span>
                            <div className="pricing-amount">₹0</div>
                            <h3>First Listing</h3>
                            <p>Start selling your first website at no cost.</p>
                        </div>

                        <div className="pricing-divider"></div>

                        <ul>
                            <li><span>✓</span> 1 website listing</li>
                            <li><span>✓</span> No upfront fee</li>
                            <li><span>✓</span> Marketplace visibility</li>
                            <li><span>✓</span> 10% commission on sale</li>
                        </ul>

                        <Link to="/signup" className="pricing-card-btn">
                            Start for Free
                        </Link>
                    </div>

                    {/* ADDITIONAL LISTING */}
                    <div className="pricing-card pricing-card-featured">
                        <div className="pricing-featured-tag">DEVELOPER PLAN</div>

                        <div className="pricing-card-top">
                            <span className="pricing-card-label">MORE PROJECTS</span>
                            <div className="pricing-amount">₹299</div>
                            <h3>Additional Listing</h3>
                            <p>List additional websites on the marketplace.</p>
                        </div>

                        <div className="pricing-divider"></div>

                        <ul>
                            <li><span>✓</span> Additional website listing</li>
                            <li><span>✓</span> Marketplace visibility</li>
                            <li><span>✓</span> Showcase your project</li>
                            <li><span>✓</span> 10% commission on sale</li>
                        </ul>

                        <Link to="/signup" className="pricing-card-btn featured-btn">
                            Become a Seller
                        </Link>
                    </div>

                    {/* COMMISSION */}
                    <div className="pricing-card">
                        <div className="pricing-card-top">
                            <span className="pricing-card-label">SUCCESS BASED</span>
                            <div className="pricing-amount">10%</div>
                            <h3>Sale Commission</h3>
                            <p>Our commission is charged only on successful sales.</p>
                        </div>

                        <div className="pricing-divider"></div>

                        <ul>
                            <li><span>✓</span> Only after a sale</li>
                            <li><span>✓</span> No sale, no commission</li>
                            <li><span>✓</span> Transparent calculation</li>
                            <li><span>✓</span> Keep 90% of sale price</li>
                        </ul>

                        <Link to="/how-it-works/developers" className="pricing-card-btn">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* EARNINGS CALCULATOR */}
            <section className="pricing-calculator">
                <div className="calculator-left">
                    <span className="pricing-eyebrow">YOUR EARNINGS</span>
                    <h2>Calculate your earnings.</h2>
                    <p>
                        See how much you earn after SiteMart's 10% commission
                        on a successful website sale.
                    </p>

                    <div className="calculator-input-wrap">
                        <label>Website selling price (₹)</label>
                        <div className="calculator-input">
                            <span>₹</span>
                            <input
                                type="number"
                                min="0"
                                value={salePrice}
                                onChange={(e) =>
                                    setSalePrice(Math.max(0, Number(e.target.value)))
                                }
                            />
                        </div>
                    </div>
                </div>

                <div className="calculator-right">
                    <div className="calculator-result">
                        <span>Website Sale Price</span>
                        <h3>₹{salePrice.toLocaleString("en-IN")}</h3>
                    </div>

                    <div className="calculator-result commission-result">
                        <span>SiteMart Commission (10%)</span>
                        <h3>− ₹{commission.toLocaleString("en-IN")}</h3>
                    </div>

                    <div className="calculator-total">
                        <span>Your Earnings</span>
                        <h2>₹{earnings.toLocaleString("en-IN")}</h2>
                        <small>90% of the sale price</small>
                    </div>
                </div>
            </section>

            {/* HOW PRICING WORKS */}
            <section className="pricing-process">
                <div className="pricing-section-heading">
                    <span>HOW IT WORKS</span>
                    <h2>Simple from start to sale.</h2>
                </div>

                <div className="pricing-process-grid">
                    <div className="pricing-process-item">
                        <div className="pricing-process-number">01</div>
                        <h3>List Your First Website</h3>
                        <p>Publish your first website listing for free.</p>
                    </div>

                    <div className="pricing-process-item">
                        <div className="pricing-process-number">02</div>
                        <h3>Add More Projects</h3>
                        <p>List additional websites for ₹299 per listing.</p>
                    </div>

                    <div className="pricing-process-item">
                        <div className="pricing-process-number">03</div>
                        <h3>Make a Sale</h3>
                        <p>When a website sells, SiteMart charges 10% commission.</p>
                    </div>

                    <div className="pricing-process-item">
                        <div className="pricing-process-number">04</div>
                        <h3>Receive Your Earnings</h3>
                        <p>Receive the remaining 90% of your successful sale.</p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="pricing-faq">
                <div className="pricing-faq-heading">
                    <span className="pricing-eyebrow">NEED CLARITY?</span>
                    <h2>Frequently asked questions.</h2>
                </div>

                <div className="pricing-faq-list">
                    {faqs.map((faq, index) => (
                        <details className="pricing-faq-item" key={index}>
                            <summary>
                                {faq.question}
                                <span>+</span>
                            </summary>
                            <p>{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="pricing-cta">
                <div>
                    <span>YOUR NEXT SALE STARTS HERE</span>
                    <h2>Ready to turn your websites into income?</h2>
                    <p>Join SiteMart and showcase your work to the world.</p>
                </div>

                <Link to="/signup" className="pricing-cta-btn">
                    Start Selling <span>↗</span>
                </Link>
            </section>
        </div>
    );
}

export default Pricing;
