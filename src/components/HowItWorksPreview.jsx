import { Link } from "react-router-dom";
import "../styles/HowItWorksPreview.css";

function HowItWorksPreview() {
    return (
        <section className="how-preview-section" id="how-it-works">
            <div className="how-preview-heading">
                <span className="how-preview-eyebrow">
                    <span className="how-preview-dot"></span>
                    HOW IT WORKS
                </span>

                <h2>
                    Simple process.
                    <span> Endless possibilities.</span>
                </h2>

                <p>
                    Whether you're buying or selling, getting started
                    with SiteMart is simple.
                </p>
            </div>

            <div className="how-preview-grid">

                {/* BUYERS */}
                <div className="how-preview-card how-buyers">
                    <div className="how-preview-card-top">
                        <div className="how-preview-icon">
                            <i className="bi bi-bag"></i>
                        </div>
                        <span className="how-preview-tag">FOR BUYERS</span>
                    </div>

                    <h3>Find your next website.</h3>

                    <p className="how-preview-description">
                        Discover, purchase and launch your next website
                        without starting from scratch.
                    </p>

                    <div className="how-preview-steps">
                        <span>Discover</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Purchase</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Launch</span>
                    </div>

                    <Link to="/how-it-works/buyers" className="how-preview-button">
                        View More Details
                        <i className="bi bi-arrow-up-right"></i>
                    </Link>
                </div>

                {/* DEVELOPERS */}
                <div className="how-preview-card how-sellers">
                    <div className="how-preview-card-top">
                        <div className="how-preview-icon">
                            <i className="bi bi-code-slash"></i>
                        </div>
                        <span className="how-preview-tag">FOR DEVELOPERS</span>
                    </div>

                    <h3>Turn your work into income.</h3>

                    <p className="how-preview-description">
                        Showcase your websites, reach global buyers
                        and earn from your creations.
                    </p>

                    <div className="how-preview-steps">
                        <span>List</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Sell</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Earn</span>
                    </div>

                    <Link to="/how-it-works/developers" className="how-preview-button">
                        View More Details
                        <i className="bi bi-arrow-up-right"></i>
                    </Link>
                </div>

            </div>
        </section>
    );
}

export default HowItWorksPreview;