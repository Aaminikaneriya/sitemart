
import "../styles/Home.css";
import Categories from "../components/Categories";
import FeaturedWebsites from "../components/FeaturedWebsites";
import WhySiteMart from "../components/WhySiteMart";
import HowItWorksPreview from "../components/HowItWorksPreview";
import DeveloperCTA from "../components/DeveloperCTA";
import FAQ from "../components/FAQ";


function Home() {
    return (
        <>
            <main className="sitemart-hero">
                <div className="hero-container">

                    {/* LEFT CONTENT */}
                    <div className="hero-content">

                        <div className="hero-eyebrow">
                            <span className="hero-eyebrow-dot"></span>
                            THE MARKETPLACE FOR READY-MADE WEBSITES
                        </div>

                        <h1>
                            Your Next Website
                            <br />
                            Is Already <span>Built.</span>
                        </h1>

                        <p className="hero-description">
                            Discover ready-made websites crafted by developers.
                            Find, preview and purchase the perfect website
                            for your next big idea.
                        </p>

                        {/* SEARCH */}
                        <div className="hero-search">
                            <i className="bi bi-search"></i>

                            <input
                                type="text"
                                placeholder="Search websites, categories, technologies..."
                            />

                            <button type="button" className="hero-search-btn">
                                Search
                            </button>
                        </div>

                        {/* CTA */}
                        <div className="hero-buttons">
                            <button className="hero-explore-btn" type="button">
                                Explore Websites
                                <i className="bi bi-arrow-up-right"></i>
                            </button>

                            <button className="hero-sell-btn" type="button">
                                Sell Your Website
                                <i className="bi bi-arrow-up-right"></i>
                            </button>
                        </div>

                        {/* TRUST */}
                        <div className="hero-trust">
                            <div className="hero-trust-item">
                                <i className="bi bi-check-circle-fill"></i>
                                <span>Quality Websites</span>
                            </div>

                            <div className="hero-trust-item">
                                <i className="bi bi-shield-check"></i>
                                <span>Secure Marketplace</span>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT PREVIEW */}
                    <div className="hero-visual">

                        <div className="hero-visual-glow"></div>

                        {/* FLOATING CARD */}
                        <div className="hero-floating-card hero-floating-top">
                            <div className="hero-floating-icon">
                                <i className="bi bi-stars"></i>
                            </div>

                            <div>
                                <span className="hero-floating-label">
                                    Curated websites
                                </span>
                                <strong>Made for your next idea.</strong>
                            </div>
                        </div>

                        {/* MAIN WEBSITE PREVIEW */}
                        <div className="hero-preview-main">

                            <div className="hero-preview-toolbar">
                                <div className="hero-preview-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>

                                <div className="hero-preview-address">
                                    <i className="bi bi-lock-fill"></i>
                                    preview.sitemart.com
                                </div>
                            </div>

                            <div className="hero-preview-website">

                                <div className="preview-website-navbar">
                                    <div className="preview-website-logo">
                                        <span></span> NORD
                                    </div>

                                    <div className="preview-website-links">
                                        <span>Home</span>
                                        <span>Collection</span>
                                        <span>About</span>
                                    </div>

                                    <i className="bi bi-bag"></i>
                                </div>

                                <div className="preview-website-content">

                                    <span className="preview-small-text">
                                        NEW COLLECTION / 2026
                                    </span>

                                    <h2>
                                        Designed for
                                        <br />
                                        <span>everyday living.</span>
                                    </h2>

                                    <p>
                                        Minimal design. Maximum comfort.
                                    </p>

                                    <button type="button">
                                        EXPLORE COLLECTION
                                        <i className="bi bi-arrow-right"></i>
                                    </button>

                                    <div className="preview-product-scene">
                                        <div className="preview-product">
                                            <div className="preview-product-shape"></div>
                                            <div className="preview-product-base"></div>
                                        </div>

                                        <div className="preview-product-side">
                                            <div className="preview-product-side-shape"></div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* FLOATING SALE CARD */}
                        <div className="hero-floating-card hero-floating-bottom">
                            <div className="hero-floating-bottom-icon">
                                <i className="bi bi-lightning-charge-fill"></i>
                            </div>

                            <div>
                                <span className="hero-floating-label">
                                    Ready to launch
                                </span>
                                <strong>Skip months of development.</strong>
                            </div>
                        </div>

                        {/* DECOR */}
                        <div className="hero-decoration-circle"></div>

                    </div>
                </div>

                {/* BOTTOM STATS */}
                <div className="hero-bottom-strip">

                    <div className="hero-bottom-heading">
                        <span>THE SMARTER WAY</span>
                        <p>To launch your next digital project.</p>
                    </div>

                    <div className="hero-stat">
                        <strong>Ready-made</strong>
                        <span>Websites ready to explore</span>
                    </div>

                    <div className="hero-stat">
                        <strong>Multiple niches</strong>
                        <span>From stores to portfolios</span>
                    </div>

                    <div className="hero-stat">
                        <strong>Built by developers</strong>
                        <span>Independent creators</span>
                    </div>

                </div>
            </main>

            {/* CATEGORIES SECTION */}
            <Categories />
            <FeaturedWebsites />
            <WhySiteMart />
            <HowItWorksPreview />
            <DeveloperCTA />
            <FAQ />
           

        </>
    );
}

export default Home;
