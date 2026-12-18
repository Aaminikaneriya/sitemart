
import { Link } from "react-router-dom";
import "../styles/HowItWorksOverview.css";

function HowItWorksOverview() {
    return (
        <section className="how-overview-page">

            <div className="how-overview-hero">
                <span className="how-overview-label">
                    THE SITEmART PROCESS
                </span>

                <h1>
                    How does <span>SiteMart</span> work?
                </h1>

                <p>
                    Whether you're looking to buy a ready-made website
                    or sell your creation, SiteMart makes the process simple.
                </p>
            </div>

            <div className="how-overview-grid">

                {/* BUYER */}

                <div className="how-overview-card how-overview-buyer">

                    <div className="how-overview-top">
                        <div className="how-overview-icon">
                            <i className="bi bi-bag"></i>
                        </div>

                        <span>FOR BUYERS</span>
                    </div>

                    <h2>Find. Purchase. Launch.</h2>

                    <p>
                        Discover professionally designed ready-made websites,
                        choose the right one for your needs and bring your idea to life.
                    </p>

                    <div className="how-overview-flow">
                        <span>Explore</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Purchase</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Launch</span>
                    </div>

                    <Link
                        to="/how-it-works/buyers"
                        className="how-overview-button"
                    >
                        Explore Buyer Process
                        <i className="bi bi-arrow-up-right"></i>
                    </Link>

                </div>

                {/* DEVELOPER */}

                <div className="how-overview-card how-overview-developer">

                    <div className="how-overview-top">
                        <div className="how-overview-icon">
                            <i className="bi bi-code-slash"></i>
                        </div>

                        <span>FOR DEVELOPERS</span>
                    </div>

                    <h2>Create. Sell. Earn.</h2>

                    <p>
                        Turn your website projects into opportunities.
                        List your creations, connect with buyers and earn.
                    </p>

                    <div className="how-overview-flow">
                        <span>Upload</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Sell</span>
                        <i className="bi bi-arrow-right"></i>
                        <span>Earn</span>
                    </div>

                    <Link
                        to="/how-it-works/developers"
                        className="how-overview-button"
                    >
                        Explore Developer Process
                        <i className="bi bi-arrow-up-right"></i>
                    </Link>

                </div>

            </div>

        </section>
    );
}

export default HowItWorksOverview;
