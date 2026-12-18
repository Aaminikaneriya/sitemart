import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./../styles/Login.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("siteMartUsers") || "[]");

        const foundUser = users.find(
            (user) =>
                user.email.toLowerCase() === email.trim().toLowerCase() &&
                user.password === password
        );

        if (!foundUser) {
            alert("Invalid email or password!");
            return;
        }

        const { password: userPassword, confirmPassword, ...loggedInUser } = foundUser;

        localStorage.setItem("siteMartUser", JSON.stringify(loggedInUser));

        window.dispatchEvent(new Event("siteMartAuthChange"));

        alert("Login successful!");

        if (foundUser.role === "seller" || foundUser.role === "developer") {
            navigate("/seller-dashboard");
        } else {
            navigate("/profile");
        }
    };

    return (
        <div className="login-page">

            {/* LEFT SECTION */}
            <div className="login-left">

                <Link to="/" className="login-logo">
                    <span className="login-logo-icon">S</span>
                    <span>SiteMart</span>
                </Link>

                <div className="login-content">
                    <span className="login-tag">SITEMART MARKETPLACE</span>

                    <h1>
                        Welcome <span>Back!</span>
                    </h1>

                    <p>
                        Discover ready-made websites designed to bring your ideas
                        to life. Find the perfect website and start your journey
                        with SiteMart.
                    </p>

                    <div className="login-highlight">
                        <div className="login-highlight-icon">↗</div>

                        <div>
                            <h4>Discover. Explore. Buy.</h4>
                            <p>Your next website is just one step away.</p>
                        </div>
                    </div>
                </div>

                <div className="login-left-footer">
                    © 2026 SiteMart. All rights reserved.
                </div>

            </div>

            {/* RIGHT SECTION */}
            <div className="login-right">

                <div className="login-form-container">

                    <Link to="/" className="login-back">
                        ← Back to Home
                    </Link>

                    <div className="login-heading">
                        <h2>Sign In</h2>
                        <p>Welcome back to SiteMart</p>
                    </div>

                    <form className="login-form" onSubmit={handleLogin}>

                        {/* EMAIL */}
                        <div className="login-field">
                            <label>Email Address</label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {/* PASSWORD */}
                        <div className="login-field">

                            <div className="password-label">
                                <label>Password</label>
                                <Link to="#">Forgot Password?</Link>
                            </div>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {/* REMEMBER */}
                        <div className="login-remember">
                            <label>
                                <input type="checkbox" />
                                Remember me
                            </label>
                        </div>

                        {/* BUTTON */}
                        <button type="submit" className="login-submit">
                            Sign In <span>↗</span>
                        </button>

                    </form>

                    {/* DIVIDER */}
                    <div className="login-divider">
                        <span>OR</span>
                    </div>

                    {/* GOOGLE */}
                    <button type="button" className="login-google">
                        <span className="google-icon">G</span>
                        Continue with Google
                    </button>

                    {/* SIGNUP */}
                    <p className="login-signup">
                        Don't have an account?{" "}
                        <Link to="/signup">Create Account</Link>
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;