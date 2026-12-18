import "../styles/WhySiteMart.css";

function WhySiteMart() {
    return (
        <section className="why-sitemart-wrapper">
            <div className="why-sitemart-box">

                {/* LEFT CONTENT */}
                <div className="why-sitemart-left">
                    <span className="why-sitemart-label">
                        <span className="why-label-dot"></span>
                        THE SITEmART ADVANTAGE
                    </span>

                    <h2>
                        Your next big idea.
                        <br />
                        <span>Already built.</span>
                    </h2>

                    <p>
                        SiteMart connects entrepreneurs with ready-made websites
                        and developers with global opportunities. Discover, buy
                        and launch your next digital business without starting
                        from scratch.
                    </p>

                    <div className="why-sitemart-bottom">
                        <span>DISCOVER. EXPLORE. BUY.</span>
                        <i className="bi bi-arrow-up-right"></i>
                    </div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="why-sitemart-right">

                    <div className="why-feature">
                        <div className="why-feature-number">01</div>
                        <div>
                            <h3>Save Time & Start Faster</h3>
                            <p>
                                Skip the long development process and get a website
                                ready for your next idea.
                            </p>
                        </div>
                    </div>

                    <div className="why-feature">
                        <div className="why-feature-number">02</div>
                        <div>
                            <h3>Find What You Really Need</h3>
                            <p>
                                Discover websites based on your industry, budget,
                                features and requirements.
                            </p>
                        </div>
                    </div>

                    <div className="why-feature">
                        <div className="why-feature-number">03</div>
                        <div>
                            <h3>Built for a Global Market</h3>
                            <p>
                                Explore digital products from developers and
                                creators across the world.
                            </p>
                        </div>
                    </div>

                    <div className="why-feature">
                        <div className="why-feature-number">04</div>
                        <div>
                            <h3>A Marketplace Made for Both</h3>
                            <p>
                                Buyers find websites while developers get a platform
                                to showcase and sell their work.
                            </p>
                        </div>
                    </div>

                </div>

                {/* DECORATIVE */}
                <div className="why-sitemart-decoration">
                    <span>S</span>
                </div>

            </div>
        </section>
    );
}

export default WhySiteMart;