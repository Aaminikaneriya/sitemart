
import React from "react";
import { Link } from "react-router-dom";
import "../styles/DeveloperCTA.css";

function DeveloperCTA() {
    return (
        <section className="developer-cta-section">
            <div className="developer-cta-container">
                <div className="developer-cta-content">
                    <span className="developer-cta-label">
                        FOR DEVELOPERS
                    </span>

                    <h2>
                        Turn Your Websites
                        <br />
                        Into <span>Income.</span>
                    </h2>

                    <p>
                        Built something amazing? List your websites on SiteMart,
                        reach buyers worldwide and turn your work into revenue.
                    </p>

                    <div className="developer-cta-actions">
                        <Link to="/signup" className="developer-cta-button">
                            Start Selling <span>↗</span>
                        </Link>
                    </div>

                    <div className="developer-cta-note">
                        <span className="developer-cta-dot"></span>
                        Join a marketplace built for creators
                    </div>
                </div>

                <div className="developer-cta-visual">
                    <div className="developer-cta-card">
                        <div className="cta-card-top">
                            <span className="cta-card-dot"></span>
                            <span className="cta-card-dot"></span>
                            <span className="cta-card-dot"></span>
                            <span className="cta-card-title">Your Earnings</span>
                        </div>

                        <div className="cta-card-body">
                            <span className="cta-card-small">Total Revenue</span>
                            <h3>$2,450.00</h3>

                            <div className="cta-card-growth">
                                ↗ 24.8% <span>this month</span>
                            </div>

                            <div className="cta-card-bars">
                                <div className="cta-bar" style={{ height: "35%" }}></div>
                                <div className="cta-bar" style={{ height: "52%" }}></div>
                                <div className="cta-bar" style={{ height: "40%" }}></div>
                                <div className="cta-bar" style={{ height: "70%" }}></div>
                                <div className="cta-bar" style={{ height: "58%" }}></div>
                                <div className="cta-bar active" style={{ height: "92%" }}></div>
                                <div className="cta-bar" style={{ height: "78%" }}></div>
                            </div>

                            <div className="cta-card-bottom">
                                <div>
                                    <span>Websites Sold</span>
                                    <strong>18</strong>
                                </div>

                                <div>
                                    <span>Active Listings</span>
                                    <strong>06</strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="developer-cta-floating">
                        <span className="cta-floating-icon">↗</span>
                        <div>
                            <strong>10% Commission</strong>
                            <span>Only when you sell</span>
                        </div>
                    </div>

                    <div className="developer-cta-circle"></div>
                </div>
            </div>
        </section>
    );
}

export default DeveloperCTA;
