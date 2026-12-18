
import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="sitemart-footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        Site<span>Mart</span>
                    </Link>

                    <p>
                        Discover ready-made websites.
                        <br />
                        Turn ideas into reality.
                    </p>

                    <div className="footer-socials">
                        <a href="#" aria-label="Instagram">ig</a>
                        <a href="#" aria-label="LinkedIn">in</a>
                        <a href="#" aria-label="GitHub">gh</a>
                    </div>
                </div>

                <div className="footer-links-group">
                    <h4>Marketplace</h4>
                    <Link to="/">Explore Websites</Link>
                    <Link to="/">Categories</Link>
                    <Link to="/">Featured</Link>
                </div>

                <div className="footer-links-group">
                    <h4>For Developers</h4>
                    <Link to="/signup">Start Selling</Link>
                    <Link to="/how-it-works/developers">How It Works</Link>
                    <Link to="/signup">Join SiteMart</Link>
                </div>

                <div className="footer-links-group">
                    <h4>Explore</h4>
                    <Link to="/how-it-works">How It Works</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/signup">Create Account</Link>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} SiteMart. All rights reserved.</p>

                <span>
                    Built for creators. Made for everyone.
                </span>
            </div>
        </footer>
    );
}

export default Footer;
