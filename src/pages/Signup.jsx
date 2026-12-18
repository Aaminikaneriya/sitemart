
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState("");
    const [step, setStep] = useState("role");
    const [sellerStep, setSellerStep] = useState(1);
    const [skills, setSkills] = useState([]);
    const [buyerData, setBuyerData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        country: "",
        password: "",
        confirmPassword: "",
        companyName: "",
        websiteInterest: "",
    });

    const updateBuyerData = (e) => {
        setBuyerData({
            ...buyerData,
            [e.target.name]: e.target.value,
        });
    };


    const [sellerData, setSellerData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        country: "",
        city: "",
        password: "",
        confirmPassword: "",
        developerName: "",
        title: "",
        experience: "",
        bio: "",
        portfolio: "",
        github: "",
        linkedin: "",
        website: "",
    });

    const updateSellerData = (e) => {
        setSellerData({
            ...sellerData,
            [e.target.name]: e.target.value,
        });
    };

    const toggleSkill = (skill) => {
        setSkills((prev) =>
            prev.includes(skill)
                ? prev.filter((item) => item !== skill)
                : [...prev, skill]
        );
    };

    const handleSellerNext = () => {
        if (sellerStep < 4) setSellerStep(sellerStep + 1);
    };

    const handleSellerBack = () => {
        if (sellerStep > 1) setSellerStep(sellerStep - 1);
        else setStep("role");
    };

    const handleBuyerSubmit = (e) => {
        e.preventDefault();

        if (buyerData.password !== buyerData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const users = JSON.parse(localStorage.getItem("siteMartUsers") || "[]");
        const emailExists = users.some(
            (user) => user.email.toLowerCase() === buyerData.email.toLowerCase()
        );

        if (emailExists) {
            alert("This email is already registered!");
            return;
        }

        const newUser = { ...buyerData, role: "buyer" };
        localStorage.setItem("siteMartUsers", JSON.stringify([...users, newUser]));

        alert("Buyer account created successfully!");
        navigate("/login");
    };

    const handleSellerSubmit = (e) => {
        e.preventDefault();

        if (sellerData.password !== sellerData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (skills.length === 0) {
            alert("Please select at least one skill!");
            return;
        }

        const users = JSON.parse(localStorage.getItem("siteMartUsers") || "[]");

        const emailExists = users.some(
            (user) => user.email.toLowerCase() === sellerData.email.toLowerCase()
        );

        if (emailExists) {
            alert("This email is already registered!");
            return;
        }

        const newUser = {
            ...sellerData,
            skills,
            role: "seller",
        };

        localStorage.setItem("siteMartUsers", JSON.stringify([...users, newUser]));

        alert("Seller account created successfully!");
        navigate("/login");
    };

    const skillOptions = [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "PHP",
        "Laravel",
        "WordPress",
        "Next.js",
        "Vue.js",
        "Angular",
        "Bootstrap",
        "Tailwind CSS",
        "UI/UX Design",
        "MySQL",
        "MongoDB",
    ];

    return (
        <div className="signup-page">
            <div className="signup-background">
                <div className="signup-bg-content">
                    <div className="signup-brand">
                        <span className="signup-brand-icon">S</span>
                        <span>SiteMart</span>
                    </div>

                    <h1>
                        Discover.
                        <br />
                        Explore.
                        <br />
                        <span>Buy & Sell.</span>
                    </h1>

                    <p>
                        A marketplace where ready-made websites
                        meet their next owners.
                    </p>
                </div>
            </div>

            <div className="signup-modal-overlay">
                <div className="role-modal">

                    <Link to="/" className="role-modal-close">
                        ×
                    </Link>

                    <div className="role-modal-logo">
                        <span className="signup-brand-icon">S</span>
                        SiteMart
                    </div>

                    {/* ROLE SELECTION */}
                    {step === "role" && (
                        <>
                            <div className="role-modal-heading">
                                <h2>Join SiteMart</h2>
                                <p>How would you like to use SiteMart?</p>
                            </div>

                            <div className="role-options">
                                <button
                                    type="button"
                                    className={`role-card ${selectedRole === "buyer" ? "selected" : ""
                                        }`}
                                    onClick={() => setSelectedRole("buyer")}
                                >
                                    <div className="role-icon buyer-icon">
                                        <i className="bi bi-bag"></i>
                                    </div>

                                    <h3>Buy Websites</h3>
                                    <p>
                                        Discover, explore and purchase
                                        ready-made websites.
                                    </p>

                                    <span className="role-card-action">
                                        I'm a Buyer <span>→</span>
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className={`role-card ${selectedRole === "seller" ? "selected" : ""
                                        }`}
                                    onClick={() => setSelectedRole("seller")}
                                >
                                    <div className="role-icon seller-icon">
                                        <i className="bi bi-code-slash"></i>
                                    </div>

                                    <h3>Sell Websites</h3>
                                    <p>
                                        Showcase your websites and
                                        earn from your creations.
                                    </p>

                                    <span className="role-card-action">
                                        I'm a Seller <span>→</span>
                                    </span>
                                </button>
                            </div>

                            {selectedRole && (
                                <div className="role-selection-message">
                                    <button
                                        type="button"
                                        className="role-continue-btn"
                                        onClick={() => {
                                            setStep("form");
                                            if (selectedRole === "seller") {
                                                setSellerStep(1);
                                            }
                                        }}
                                    >
                                        Continue <span>→</span>
                                    </button>
                                </div>
                            )}
                        </>
                    )}

                    {/* BUYER FORM */}
                    {step === "form" && selectedRole === "buyer" && (
                        <div className="buyer-form-section">
                            <button
                                type="button"
                                className="signup-back-btn"
                                onClick={() => setStep("role")}
                            >
                                <i className="bi bi-arrow-left"></i> Back
                            </button>

                            <div className="role-modal-heading buyer-heading">
                                <h2>Create Buyer Account</h2>
                                <p>Enter your details to get started.</p>
                            </div>

                            <form className="buyer-form" onSubmit={handleBuyerSubmit}>

                                <div className="buyer-form-row">
                                    <div className="buyer-field">
                                        <label>First Name *</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={buyerData.firstName}
                                            onChange={updateBuyerData}
                                            required
                                            placeholder="First name"
                                        />
                                    </div>

                                    <div className="buyer-field">
                                        <label>Last Name *</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={buyerData.lastName}
                                            onChange={updateBuyerData}
                                            required
                                            placeholder="Last name"
                                        />
                                    </div>
                                </div>

                                <div className="buyer-field">
                                    <label>Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={buyerData.email}
                                        onChange={updateBuyerData}
                                        required
                                        placeholder="Email address"
                                    />
                                </div>

                                <div className="buyer-field">
                                    <label>Country *</label>
                                    <select required defaultValue="">
                                        <option value="" disabled>Select country</option>
                                        <option>India</option>
                                        <option>United States</option>
                                        <option>United Kingdom</option>
                                        <option>Canada</option>
                                        <option>Australia</option>
                                        <option>Other</option>
                                        name="country"
                                        value={buyerData.country}
                                        onChange={updateBuyerData}
                                    </select>
                                </div>

                                <div className="buyer-form-row">
                                    <div className="buyer-field">
                                        <label>Password *</label>
                                        <input
                                            type="password"
                                            name="password"
                                            value={buyerData.password}
                                            onChange={updateBuyerData}
                                            required
                                            minLength="8"
                                        />
                                    </div>

                                    <div className="buyer-field">
                                        <label>Confirm Password *</label>
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={buyerData.confirmPassword}
                                            onChange={updateBuyerData}
                                            required
                                            minLength="8"
                                        />
                                    </div>
                                </div>

                                <div className="buyer-field">
                                    <label>Company / Business Name</label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        value={buyerData.companyName}
                                        onChange={updateBuyerData}
                                        placeholder="Optional"
                                    />
                                </div>

                                <div className="buyer-field">
                                    <label>Website Interest</label>
                                    <select defaultValue="">
                                        <option value="" disabled>Select category</option>
                                        <option>E-commerce</option>
                                        <option>Portfolio</option>
                                        <option>Business</option>
                                        <option>Landing Page</option>
                                        <option>Blog</option>
                                        <option>SaaS</option>
                                        <option>Education</option>
                                        <option>Other</option>
                                        name="websiteInterest"
                                        value={buyerData.websiteInterest}
                                        onChange={updateBuyerData}
                                    </select>
                                </div>

                                <label className="buyer-terms">
                                    <input type="checkbox" required />
                                    <span>
                                        I agree to the <Link to="/terms">Terms</Link> and{" "}
                                        <Link to="/privacy">Privacy Policy</Link>.
                                    </span>
                                </label>

                                <button type="submit" className="role-continue-btn">
                                    Create Buyer Account →
                                </button>
                            </form>
                        </div>
                    )}

                    {/* SELLER FORM */}
                    {step === "form" && selectedRole === "seller" && (
                        <div className="seller-form-section">

                            <button
                                type="button"
                                className="signup-back-btn"
                                onClick={handleSellerBack}
                            >
                                <i className="bi bi-arrow-left"></i>
                                {sellerStep === 1 ? "Back" : "Previous Step"}
                            </button>

                            {/* PROGRESS */}
                            <div className="seller-progress">
                                <div className="seller-progress-top">
                                    <span>Seller Registration</span>
                                    <span>Step {sellerStep} of 4</span>
                                </div>

                                <div className="seller-progress-track">
                                    <div
                                        className="seller-progress-fill"
                                        style={{ width: `${sellerStep * 25}%` }}
                                    ></div>
                                </div>

                                <div className="seller-step-labels">
                                    <span className={sellerStep >= 1 ? "active" : ""}>Personal</span>
                                    <span className={sellerStep >= 2 ? "active" : ""}>Profile</span>
                                    <span className={sellerStep >= 3 ? "active" : ""}>Skills</span>
                                    <span className={sellerStep >= 4 ? "active" : ""}>Agreement</span>
                                </div>
                            </div>

                            <form onSubmit={handleSellerSubmit}>

                                {/* STEP 1 */}
                                {sellerStep === 1 && (
                                    <div className="seller-step-content">
                                        <div className="role-modal-heading seller-heading">
                                            <h2>Personal Details</h2>
                                            <p>Let's start with your basic information.</p>
                                        </div>

                                        <div className="buyer-form-row">
                                            <div className="buyer-field">
                                                <label>First Name *</label>
                                                <input
                                                    name="firstName"
                                                    value={sellerData.firstName}
                                                    onChange={updateSellerData}
                                                    placeholder="First name"
                                                    required
                                                />
                                            </div>

                                            <div className="buyer-field">
                                                <label>Last Name *</label>
                                                <input
                                                    name="lastName"
                                                    value={sellerData.lastName}
                                                    onChange={updateSellerData}
                                                    placeholder="Last name"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-field">
                                            <label>Email Address *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={sellerData.email}
                                                onChange={updateSellerData}
                                                placeholder="Email address"
                                                required
                                            />
                                        </div>

                                        <div className="buyer-field">
                                            <label>Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={sellerData.phone}
                                                onChange={updateSellerData}
                                                placeholder="Phone number"
                                                required
                                            />
                                        </div>

                                        <div className="buyer-form-row">
                                            <div className="buyer-field">
                                                <label>Country *</label>
                                                <select
                                                    name="country"
                                                    value={sellerData.country}
                                                    onChange={updateSellerData}
                                                    required
                                                >
                                                    <option value="">Select country</option>
                                                    <option>India</option>
                                                    <option>United States</option>
                                                    <option>United Kingdom</option>
                                                    <option>Canada</option>
                                                    <option>Australia</option>
                                                    <option>Other</option>
                                                </select>
                                            </div>

                                            <div className="buyer-field">
                                                <label>City *</label>
                                                <input
                                                    name="city"
                                                    value={sellerData.city}
                                                    onChange={updateSellerData}
                                                    placeholder="City"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="buyer-form-row">
                                            <div className="buyer-field">
                                                <label>Password *</label>
                                                <input
                                                    type="password"
                                                    name="password"
                                                    value={sellerData.password}
                                                    onChange={updateSellerData}
                                                    minLength="8"
                                                    placeholder="Minimum 8 characters"
                                                    required
                                                />
                                            </div>

                                            <div className="buyer-field">
                                                <label>Confirm Password *</label>
                                                <input
                                                    type="password"
                                                    name="confirmPassword"
                                                    value={sellerData.confirmPassword}
                                                    onChange={updateSellerData}
                                                    minLength="8"
                                                    placeholder="Confirm password"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* STEP 2 */}
                                {sellerStep === 2 && (
                                    <div className="seller-step-content">
                                        <div className="role-modal-heading seller-heading">
                                            <h2>Professional Profile</h2>
                                            <p>Tell buyers about your professional background.</p>
                                        </div>

                                        <div className="buyer-field">
                                            <label>Developer / Studio Name *</label>
                                            <input
                                                name="developerName"
                                                value={sellerData.developerName}
                                                onChange={updateSellerData}
                                                placeholder="Name of your studio or profile"
                                                required
                                            />
                                        </div>

                                        <div className="buyer-field">
                                            <label>Professional Title *</label>
                                            <select
                                                name="title"
                                                value={sellerData.title}
                                                onChange={updateSellerData}
                                                required
                                            >
                                                <option value="">Select title</option>
                                                <option>Frontend Developer</option>
                                                <option>Full Stack Developer</option>
                                                <option>Backend Developer</option>
                                                <option>UI/UX Designer</option>
                                                <option>Web Designer</option>
                                                <option>WordPress Developer</option>
                                                <option>Freelance Developer</option>
                                                <option>Development Agency</option>
                                                <option>Other</option>
                                            </select>
                                        </div>

                                        <div className="buyer-field">
                                            <label>Experience *</label>
                                            <select
                                                name="experience"
                                                value={sellerData.experience}
                                                onChange={updateSellerData}
                                                required
                                            >
                                                <option value="">Select experience</option>
                                                <option>Beginner</option>
                                                <option>Less than 1 year</option>
                                                <option>1–2 years</option>
                                                <option>3–5 years</option>
                                                <option>5+ years</option>
                                            </select>
                                        </div>

                                        <div className="buyer-field">
                                            <label>Professional Bio *</label>
                                            <textarea
                                                name="bio"
                                                value={sellerData.bio}
                                                onChange={updateSellerData}
                                                placeholder="Tell buyers about yourself and your work..."
                                                rows="4"
                                                required
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* STEP 3 */}
                                {sellerStep === 3 && (
                                    <div className="seller-step-content">
                                        <div className="role-modal-heading seller-heading">
                                            <h2>Skills & Portfolio</h2>
                                            <p>Select your technologies and share your work.</p>
                                        </div>

                                        <div className="buyer-field">
                                            <label>Technology & Skills *</label>

                                            <div className="seller-skills-grid">
                                                {skillOptions.map((skill) => (
                                                    <button
                                                        type="button"
                                                        key={skill}
                                                        className={`seller-skill ${skills.includes(skill) ? "selected" : ""
                                                            }`}
                                                        onClick={() => toggleSkill(skill)}
                                                    >
                                                        {skills.includes(skill) && (
                                                            <i className="bi bi-check2"></i>
                                                        )}
                                                        {skill}
                                                    </button>
                                                ))}
                                            </div>

                                            <input
                                                type="text"
                                                value={skills.join(", ")}
                                                readOnly
                                                hidden
                                            />
                                        </div>

                                        <div className="buyer-field">
                                            <label>Portfolio URL</label>
                                            <input
                                                type="url"
                                                name="portfolio"
                                                value={sellerData.portfolio}
                                                onChange={updateSellerData}
                                                placeholder="https://yourportfolio.com"
                                            />
                                        </div>

                                        <div className="buyer-field">
                                            <label>GitHub URL</label>
                                            <input
                                                type="url"
                                                name="github"
                                                value={sellerData.github}
                                                onChange={updateSellerData}
                                                placeholder="https://github.com/username"
                                            />
                                        </div>

                                        <div className="buyer-field">
                                            <label>LinkedIn URL</label>
                                            <input
                                                type="url"
                                                name="linkedin"
                                                value={sellerData.linkedin}
                                                onChange={updateSellerData}
                                                placeholder="https://linkedin.com/in/username"
                                            />
                                        </div>

                                        <div className="buyer-field">
                                            <label>Personal Website</label>
                                            <input
                                                type="url"
                                                name="website"
                                                value={sellerData.website}
                                                onChange={updateSellerData}
                                                placeholder="https://yourwebsite.com"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* STEP 4 */}
                                {sellerStep === 4 && (
                                    <div className="seller-step-content">
                                        <div className="role-modal-heading seller-heading">
                                            <h2>Seller Agreement</h2>
                                            <p>Review and accept the marketplace rules.</p>
                                        </div>

                                        <div className="seller-agreement-card">
                                            <div className="seller-agreement-item">
                                                <i className="bi bi-shield-check"></i>
                                                <div>
                                                    <h4>Ownership & Rights</h4>
                                                    <p>
                                                        I confirm that I own or have the legal
                                                        rights to sell the websites and assets
                                                        I upload to SiteMart.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="seller-agreement-item">
                                                <i className="bi bi-percent"></i>
                                                <div>
                                                    <h4>Marketplace Commission</h4>
                                                    <p>
                                                        I understand that SiteMart may charge a
                                                        commission on completed website sales,
                                                        as described in its seller policy.
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="seller-agreement-item">
                                                <i className="bi bi-file-earmark-text"></i>
                                                <div>
                                                    <h4>Marketplace Rules</h4>
                                                    <p>
                                                        I agree to follow SiteMart's seller,
                                                        payment, copyright and marketplace policies.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="seller-final-checkboxes">
                                            <label>
                                                <input type="checkbox" required />
                                                <span>
                                                    I confirm that the information I provided
                                                    is accurate.
                                                </span>
                                            </label>

                                            <label>
                                                <input type="checkbox" required />
                                                <span>
                                                    I agree to the Seller Terms, Privacy Policy
                                                    and Marketplace Rules.
                                                </span>
                                            </label>

                                            <label>
                                                <input type="checkbox" required />
                                                <span>
                                                    I accept the SiteMart seller commission policy.
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* STEP BUTTONS */}
                                <div className="seller-form-buttons">
                                    {sellerStep < 4 ? (
                                        <button
                                            type="button"
                                            className="role-continue-btn"
                                            onClick={handleSellerNext}
                                        >
                                            Next Step <span>→</span>
                                        </button>
                                    ) : (
                                        <button
                                            type="submit"
                                            className="role-continue-btn"
                                        >
                                            Create Seller Account <span>→</span>
                                        </button>
                                    )}
                                </div>

                            </form>
                        </div>
                    )}

                    <div className="role-modal-footer">
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signup;
