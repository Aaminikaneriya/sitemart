
import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { websites } from "./Shop";
import "../styles/WebsiteDetails.css";

function WebsiteDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const site = websites.find((item) => item.id === Number(id));

    if (!site) {
        return (
            <div className="website-not-found">
                <h2>Website not found</h2>
                <Link to="/shop">Back to Explore</Link>
            </div>
        );
    }

    const handlePurchase = () => {
        const user = JSON.parse(localStorage.getItem("siteMartUser") || "null");

        // Check login
        if (!user || !user.email) {
            alert("Please login to purchase this website.");
            navigate("/login");
            return;
        }

        // Only buyers can purchase
        if (user.role !== "buyer") {
            alert("Only buyer accounts can purchase websites.");
            return;
        }

        // User specific purchase storage
        const purchaseKey = `siteMartPurchases_${user.email.toLowerCase()}`;

        const existingPurchases = JSON.parse(
            localStorage.getItem(purchaseKey) || "[]"
        );

        // Prevent duplicate purchase
        const alreadyPurchased = existingPurchases.some(
            (item) => item.id === site.id
        );

        if (alreadyPurchased) {
            alert("You have already purchased this website!");
            navigate("/profile");
            return;
        }

        // Store temporary checkout information
        const checkoutData = {
            id: site.id,
            title: site.title,
            image: site.image,
            category: site.category,
            price: site.price,
            tech: site.tech,
            description: site.description,
            orderId: `SM-${Date.now()}`,
        };

        localStorage.setItem(
            "siteMartCheckout",
            JSON.stringify(checkoutData)
        );

        navigate("/checkout");
    };

    return (
        <div className="website-details-page">
            <div className="website-details-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/shop">Explore</Link>
                <span>/</span>
                <span>{site.title}</span>
            </div>

            <section className="website-details-hero">
                <div className="website-details-main">

                    <div className="website-details-image">
                        <img src={site.image} alt={site.title} />

                        {site.featured && (
                            <span className="website-details-featured">
                                Featured Website
                            </span>
                        )}
                    </div>

                    <a
                        href={site.demoUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="website-live-preview-btn"
                        onClick={(e) => {
                            if (!site.demoUrl) {
                                e.preventDefault();
                                alert("Live preview link is not available yet.");
                            }
                        }}
                    >
                        <span>↗</span> Live Preview
                    </a>

                    <div className="website-details-heading">
                        <div className="website-details-category">
                            {site.category}
                        </div>

                        <h1>{site.title}</h1>

                        <div className="website-details-rating">
                            <span>★</span>
                            {site.rating}
                            <span className="website-details-reviews">
                                ({site.reviews} reviews)
                            </span>
                        </div>

                        <p>{site.description}</p>
                    </div>
                </div>

                <aside className="website-details-buy-card">
                    <span className="website-details-price-label">
                        LISTING PRICE
                    </span>

                    <h2>${site.price}</h2>

                    <p>One-time purchase</p>

                    <button
                        className="website-details-buy-button"
                        onClick={handlePurchase}
                    >
                        Buy Now <span>↗</span>
                    </button>

                    <div className="website-details-trust">
                        <div>
                            <span>✓</span> Secure purchase
                        </div>

                        <div>
                            <span>✓</span> Website ownership transfer
                        </div>

                        <div>
                            <span>✓</span> Ready-to-use website
                        </div>
                    </div>

                    <div className="website-details-buy-note">
                        <span>i</span>

                        <p>
                            Review the website details before completing your purchase.
                        </p>
                    </div>
                </aside>
            </section>

            <section className="website-details-info">
                <div className="website-details-description">
                    <span className="details-section-label">
                        ABOUT THIS WEBSITE
                    </span>

                    <h2>Built for your next idea.</h2>

                    <p>{site.description}</p>

                    <div className="website-details-feature-list">
                        <h3>What's included</h3>

                        {[
                            "Complete website source code",
                            "Responsive website design",
                            "Included technologies and components",
                            "Website files for customization",
                        ].map((feature, index) => (
                            <div key={index} className="details-feature">
                                <span>✓</span>
                                {feature}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="website-details-specs">
                    <span className="details-section-label">
                        WEBSITE OVERVIEW
                    </span>

                    <h2>Specifications</h2>

                    <div className="details-spec-row">
                        <span>Category</span>
                        <strong>{site.category}</strong>
                    </div>

                    <div className="details-spec-row">
                        <span>Price</span>
                        <strong>${site.price} USD</strong>
                    </div>

                    <div className="details-spec-row">
                        <span>Responsive</span>
                        <strong>{site.responsive ? "Yes" : "No"}</strong>
                    </div>

                    <div className="details-spec-row">
                        <span>Rating</span>
                        <strong>★ {site.rating}</strong>
                    </div>

                    <div className="details-spec-row">
                        <span>Listed</span>
                        <strong>{site.date}</strong>
                    </div>
                </div>
            </section>

            <section className="website-details-tech-section">
                <span className="details-section-label">
                    TECH STACK
                </span>

                <h2>Built with the right tools.</h2>

                <div className="website-details-tech-list">
                    {site.tech.map((technology) => (
                        <span key={technology}>{technology}</span>
                    ))}
                </div>
            </section>

            <section className="website-details-bottom-cta">
                <div>
                    <span>MAKE IT YOURS</span>

                    <h2>Ready to start with {site.title}?</h2>

                    <p>
                        Get this website and take your next idea forward.
                    </p>
                </div>

                <button onClick={handlePurchase}>
                    Buy Now · ${site.price} <span>↗</span>
                </button>
            </section>
        </div>
    );
}

export default WebsiteDetails;
