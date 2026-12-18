
import { useLocation } from "react-router-dom";
import "../styles/HowItWorks.css";

function HowItWorks() {
    const location = useLocation();

    const isBuyer = location.pathname === "/how-it-works/buyers";

    const buyerSteps = [
        {
            number: "01",
            icon: "bi-search",
            title: "Explore Websites",
            description:
                "Browse ready-made websites across different categories and discover the perfect website for your business or project."
        },
        {
            number: "02",
            icon: "bi-eye",
            title: "Preview & Choose",
            description:
                "Explore the live preview, features, design and website details before making your decision."
        },
        {
            number: "03",
            icon: "bi-credit-card",
            title: "Secure Purchase",
            description:
                "Choose your website and complete the purchase through the available payment process."
        },
        {
            number: "04",
            icon: "bi-download",
            title: "Receive Your Website",
            description:
                "After your purchase, get access to your website files and the necessary delivery information."
        },
        {
            number: "05",
            icon: "bi-rocket-takeoff",
            title: "Launch Your Project",
            description:
                "Customize your website, connect your domain and take your project live."
        }
    ];

    const developerSteps = [
        {
            number: "01",
            icon: "bi-person-plus",
            title: "Create Your Account",
            description:
                "Join SiteMart as a developer and create your account to start listing and selling your website projects."
        },
        {
            number: "02",
            icon: "bi-cloud-arrow-up",
            title: "Upload Your Website",
            description:
                "Submit your website, screenshots, description, category, preview link and required website files."
        },
        {
            number: "03",
            icon: "bi-card-checklist",
            title: "List Your Website",
            description:
                "Your website listing can be published on SiteMart after completing the platform's listing requirements and review process."
        },
        {
            number: "04",
            icon: "bi-cart-check",
            title: "Make a Sale",
            description:
                "Your listed website gets discovered by buyers. When someone purchases your website, the order is processed through SiteMart."
        },
        {
            number: "05",
            icon: "bi-wallet2",
            title: "Earn Money",
            description:
                "Earn from your website sales. SiteMart retains a 10% marketplace commission on each successful sale, while the remaining amount goes to the seller, subject to the payout terms."
        }
    ];

    const steps = isBuyer ? buyerSteps : developerSteps;

    return (
        <section className="how-details-page">

            <div className="how-details-hero">
                <span className="how-details-label">
                    HOW SITEmART WORKS
                </span>

                <h1>
                    {isBuyer
                        ? <>Buy your perfect <span>website.</span></>
                        : <>Turn your work into <span>income.</span></>}
                </h1>

                <p>
                    {isBuyer
                        ? "Discover ready-made websites, find the right fit for your idea and get started."
                        : "Showcase your creations, reach global buyers and earn by selling your ready-made websites."}
                </p>
            </div>

            <div className="buyer-steps-container">

                <div className="buyer-steps-heading">
                    <span>
                        {isBuyer ? "THE BUYING PROCESS" : "THE SELLING PROCESS"}
                    </span>

                    <h2>
                        {isBuyer
                            ? "From discovery to launch."
                            : "From upload to earnings."}
                    </h2>
                </div>

                <div className="buyer-steps-list">

                    {steps.map((step) => (
                        <div className="buyer-step-card" key={step.number}>

                            <div className="buyer-step-left">
                                <div className="buyer-step-icon">
                                    <i className={`bi ${step.icon}`}></i>
                                </div>

                                <span className="buyer-step-number">
                                    {step.number}
                                </span>
                            </div>

                            <div className="buyer-step-content">
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>

                            <div className="buyer-step-arrow">
                                <i className="bi bi-arrow-up-right"></i>
                            </div>

                        </div>
                    ))}

                </div>
            </div>

            {!isBuyer && (
                <div className="developer-fees-section">

                    <div className="developer-fees-heading">
                        <span>SELLER PRICING</span>
                        <h2>Simple. Transparent. Fair.</h2>
                    </div>

                    <div className="developer-fees-grid">

                        <div className="developer-fee-card">
                            <span className="developer-fee-icon">
                                <i className="bi bi-gift"></i>
                            </span>

                            <h3>First Listing</h3>

                            <div className="developer-fee-price">
                                FREE
                            </div>

                            <p>
                                Your first website listing on SiteMart
                                is free.
                            </p>
                        </div>

                        <div className="developer-fee-card">
                            <span className="developer-fee-icon">
                                <i className="bi bi-plus-circle"></i>
                            </span>

                            <h3>Additional Listing</h3>

                            <div className="developer-fee-price">
                                ₹299
                            </div>

                            <p>
                                A fee of ₹299 applies to additional
                                website uploads.
                            </p>
                        </div>

                        <div className="developer-fee-card">
                            <span className="developer-fee-icon">
                                <i className="bi bi-percent"></i>
                            </span>

                            <h3>Sale Commission</h3>

                            <div className="developer-fee-price">
                                10%
                            </div>

                            <p>
                                SiteMart retains 10% commission
                                on each successful website sale.
                            </p>
                        </div>

                    </div>
                </div>
            )}

        </section>
    );
}

export default HowItWorks;
