import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/Navbar.css";

function Navbar() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const updateUser = () => {
            const storedUser = localStorage.getItem("siteMartUser");

            if (storedUser) {
                try {
                    setUser(JSON.parse(storedUser));
                } catch {
                    setUser(null);
                }
            } else {
                setUser(null);
            }
        };

        updateUser();

        window.addEventListener("siteMartAuthChange", updateUser);
        window.addEventListener("storage", updateUser);

        return () => {
            window.removeEventListener("siteMartAuthChange", updateUser);
            window.removeEventListener("storage", updateUser);
        };
    }, []);

    const role = user?.role?.toLowerCase();
    const isSeller = role === "seller" || role === "developer";
    const isBuyer = role === "buyer";

    return (
        <nav className="navbar">
            <div className="nav-container">

                {/* Logo */}
                <Link to="/" className="nav-logo">
                    <span className="logo-icon">S</span>
                    <span className="logo-text">SiteMart</span>
                </Link>

                {/* Navigation Links */}
                <div className="nav-links">

                    <NavLink to="/" end className="nav-link">
                        Home
                    </NavLink>

                    <NavLink to="/shop" className="nav-link">
                        Explore
                    </NavLink>

                    <NavLink to="/how-it-works" className="nav-link">
                        How It Works
                    </NavLink>

                    <NavLink to="/pricing" className="nav-link">
                        Pricing
                    </NavLink>

                    <NavLink to="/contact" className="nav-link">
                        Contact
                    </NavLink>

                </div>

                {/* Nav Actions */}
                <div className="nav-actions">

                    {!user && (
                        <>
                            <Link to="/login" className="nav-login">
                                Login
                            </Link>

                            <Link to="/signup" className="nav-sell-btn">
                                Start Selling <span>↗</span>
                            </Link>
                        </>
                    )}

                    {isSeller && (
                        <Link to="/seller-dashboard" className="nav-dashboard-btn">
                            Dashboard <span>↗</span>
                        </Link>
                    )}

                    {isBuyer && (
                        <Link to="/profile" className="nav-profile-link">
                            Profile
                        </Link>
                    )}

                </div>

            </div>
        </nav>
    );
}

export default Navbar;