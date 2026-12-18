
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { websites } from "./Shop";
import "../styles/Profile.css";

function Profile() {
    const navigate = useNavigate();

    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("siteMartUser") || "{}")
    );

    const savedKey = user?.email
        ? `siteMartSaved_${user.email.toLowerCase()}`
        : "siteMartSaved_guest";

    const [activeTab, setActiveTab] = useState("overview");

    const [savedIds, setSavedIds] = useState(() =>
        JSON.parse(localStorage.getItem(savedKey) || "[]")
    );
    const purchaseKey = user?.email
        ? `siteMartPurchases_${user.email.toLowerCase()}`
        : "siteMartPurchases_guest";

    const [purchases] = useState(() =>
        JSON.parse(localStorage.getItem(purchaseKey) || "[]")
    );

    const [editData, setEditData] = useState({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        country: user.country || "",
        companyName: user.companyName || "",
    });

    const [saveMessage, setSaveMessage] = useState("");

    const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();

    const savedWebsites = websites.filter((site) =>
        savedIds.includes(site.id)
    );

    const handleLogout = () => {
        localStorage.removeItem("siteMartUser");
        localStorage.removeItem("user");
        localStorage.removeItem("loggedInUser");

        window.dispatchEvent(new Event("siteMartAuthChange"));
        navigate("/");
    };

    const removeSaved = (id) => {
        const updated = savedIds.filter((item) => item !== id);

        setSavedIds(updated);
        localStorage.setItem(savedKey, JSON.stringify(updated));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setEditData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setSaveMessage("");
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();

        const updatedUser = {
            ...user,
            firstName: editData.firstName.trim(),
            lastName: editData.lastName.trim(),
            country: editData.country.trim(),
            companyName: editData.companyName.trim(),
        };

        localStorage.setItem("siteMartUser", JSON.stringify(updatedUser));

        setUser(updatedUser);

        window.dispatchEvent(new Event("siteMartAuthChange"));

        setSaveMessage("Profile updated successfully!");
    };

    const handleDownloadDemo = (site) => {
        const demoContent = `
<!DOCTYPE html>
<html>
<head>
    <title>${site.title}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f5f5f0;
            padding: 50px;
            text-align: center;
        }
        .card {
            background: white;
            padding: 40px;
            border-radius: 15px;
            max-width: 600px;
            margin: auto;
        }
        h1 {
            color: #242424;
        }
    </style>
</head>
<body>
    <div class="card">
        <h1>${site.title}</h1>
        <p>Category: ${site.category}</p>
        <p>Technologies: ${site.tech?.join(", ")}</p>
        <p>This is a SiteMart demo download.</p>
    </div>
</body>
</html>`;

        const blob = new Blob([demoContent], {
            type: "text/html"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${site.title.replace(/\s+/g, "-")}-demo.html`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    return (
        <div className="buyer-profile-page">

            {/* SIDEBAR */}
            <aside className="buyer-profile-sidebar">

                <Link to="/" className="buyer-profile-logo">
                    <span className="buyer-logo-icon">S</span>
                    SiteMart
                </Link>

                <div className="buyer-profile-user">
                    <div className="buyer-avatar">
                        {fullName.charAt(0).toUpperCase() || "B"}
                    </div>

                    <div>
                        <h4>{fullName || "Buyer"}</h4>
                        <p>Buyer Account</p>
                    </div>
                </div>

                <nav className="buyer-profile-nav">

                    <button
                        className={activeTab === "overview" ? "active" : ""}
                        onClick={() => setActiveTab("overview")}
                    >
                        <span>⌂</span> Overview
                    </button>

                    <button
                        className={activeTab === "purchases" ? "active" : ""}
                        onClick={() => setActiveTab("purchases")}
                    >
                        <span>▣</span> My Purchases
                    </button>

                    <button
                        className={activeTab === "saved" ? "active" : ""}
                        onClick={() => setActiveTab("saved")}
                    >
                        <span>♡</span> Saved Websites
                    </button>

                    <button
                        className={activeTab === "settings" ? "active" : ""}
                        onClick={() => {
                            setEditData({
                                firstName: user.firstName || "",
                                lastName: user.lastName || "",
                                country: user.country || "",
                                companyName: user.companyName || "",
                            });
                            setSaveMessage("");
                            setActiveTab("settings");
                        }}
                    >
                        <span>⚙</span> Account Settings
                    </button>

                </nav>

                <div className="buyer-sidebar-bottom">
                    <Link to="/shop">Explore Websites ↗</Link>

                    <button onClick={handleLogout}>
                        ↪ Logout
                    </button>
                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="buyer-profile-main">

                <div className="buyer-profile-topbar">
                    <div>
                        <span className="buyer-profile-eyebrow">
                            MY ACCOUNT
                        </span>

                        <h1>Welcome, {user.firstName || "Buyer"}!</h1>

                        <p>
                            Manage your SiteMart account and websites.
                        </p>
                    </div>

                    <Link to="/shop" className="buyer-explore-btn">
                        Explore Websites ↗
                    </Link>
                </div>

                {/* OVERVIEW */}
                {activeTab === "overview" && (
                    <>
                        <div className="buyer-profile-stats">

                            <div className="buyer-stat-card">
                                <span className="buyer-stat-icon">▣</span>
                                <p>Total Purchases</p>
                                <h2>{purchases.length}</h2>
                            </div>

                            <div className="buyer-stat-card">
                                <span className="buyer-stat-icon">♡</span>
                                <p>Saved Websites</p>
                                <h2>{savedIds.length}</h2>
                            </div>

                            <div className="buyer-stat-card">
                                <span className="buyer-stat-icon">↗</span>
                                <p>Account Status</p>
                                <h2>Active</h2>
                            </div>

                        </div>

                        {/* PERSONAL INFORMATION */}
                        <section className="buyer-profile-card">

                            <div className="buyer-section-heading">
                                <div>
                                    <h2>Personal Information</h2>
                                    <p>Your account details</p>
                                </div>

                                <button
                                    className="buyer-edit-btn"
                                    onClick={() => {
                                        setEditData({
                                            firstName: user.firstName || "",
                                            lastName: user.lastName || "",
                                            country: user.country || "",
                                            companyName: user.companyName || "",
                                        });
                                        setSaveMessage("");
                                        setActiveTab("settings");
                                    }}
                                >
                                    Edit Profile
                                </button>
                            </div>

                            <div className="buyer-info-grid">

                                <div className="buyer-info-item">
                                    <span>First Name</span>
                                    <strong>{user.firstName || "—"}</strong>
                                </div>

                                <div className="buyer-info-item">
                                    <span>Last Name</span>
                                    <strong>{user.lastName || "—"}</strong>
                                </div>

                                <div className="buyer-info-item">
                                    <span>Email Address</span>
                                    <strong>{user.email || "—"}</strong>
                                </div>

                                <div className="buyer-info-item">
                                    <span>Country</span>
                                    <strong>{user.country || "—"}</strong>
                                </div>

                                <div className="buyer-info-item">
                                    <span>Company</span>
                                    <strong>{user.companyName || "—"}</strong>
                                </div>

                            </div>
                        </section>

                        {/* PURCHASES */}
                        {/* PURCHASES */}
                        <section className="buyer-profile-card">

                            <div className="buyer-section-heading">
                                <div>
                                    <h2>My Purchases</h2>
                                    <p>Your purchased website templates</p>
                                </div>

                                <button
                                    className="buyer-view-btn"
                                    onClick={() => setActiveTab("purchases")}
                                >
                                    View All →
                                </button>
                            </div>

                            {purchases.length > 0 ? (

                                <div className="buyer-saved-grid">

                                    {purchases.map((site) => (
                                        <article
                                            className="buyer-saved-card"
                                            key={site.orderId}
                                        >

                                            <div className="buyer-saved-image">
                                                <img
                                                    src={site.image}
                                                    alt={site.title}
                                                />
                                            </div>

                                            <div className="buyer-saved-content">

                                                <span className="buyer-saved-category">
                                                    {site.category}
                                                </span>

                                                <h3>{site.title}</h3>

                                                <div className="buyer-saved-tech">
                                                    {site.tech?.map((tech) => (
                                                        <span key={tech}>{tech}</span>
                                                    ))}
                                                </div>

                                                <div className="buyer-saved-bottom">
                                                    <strong>${site.price}</strong>

                                                    <Link to={`/website/${site.id}`}>
                                                        View Details ↗
                                                    </Link>
                                                </div>

                                                <div className="buyer-purchase-meta">
                                                    <p>
                                                        <strong>Order ID:</strong> {site.orderId}
                                                    </p>

                                                    <p>
                                                        <strong>Purchased:</strong>{" "}
                                                        {new Date(
                                                            site.purchaseDate
                                                        ).toLocaleDateString()}
                                                    </p>

                                                    <button
                                                        className="buyer-download-btn"
                                                        onClick={() => handleDownloadDemo(site)}
                                                    >
                                                        ↓ Download Website
                                                    </button>
                                                </div>

                                            </div>

                                        </article>
                                    ))}

                                </div>

                            ) : (

                                <div className="buyer-empty-state">
                                    <div className="buyer-empty-icon">▣</div>

                                    <h3>No purchases yet</h3>

                                    <p>
                                        Once you purchase a website, it will appear here.
                                    </p>

                                    <Link to="/shop" className="buyer-empty-btn">
                                        Explore Websites
                                    </Link>
                                </div>

                            )}

                        </section>

                    </>
                )}


                {/* PURCHASES */}
                {activeTab === "purchases" && (
                    <section className="buyer-profile-card">

                        <div className="buyer-section-heading">
                            <div>
                                <h2>My Purchases</h2>
                                <p>{purchases.length} purchased websites</p>
                            </div>
                        </div>

                        {purchases.length > 0 ? (

                            <div className="buyer-saved-grid">

                                {purchases.map((site) => (
                                    <article
                                        className="buyer-saved-card"
                                        key={site.orderId}
                                    >

                                        <div className="buyer-saved-image">
                                            <img
                                                src={site.image}
                                                alt={site.title}
                                            />
                                        </div>

                                        <div className="buyer-saved-content">

                                            <span className="buyer-saved-category">
                                                {site.category}
                                            </span>

                                            <h3>{site.title}</h3>

                                            <div className="buyer-saved-tech">
                                                {site.tech?.map((tech) => (
                                                    <span key={tech}>{tech}</span>
                                                ))}
                                            </div>

                                            <div className="buyer-saved-bottom">
                                                <strong>${site.price}</strong>

                                                <Link to={`/website/${site.id}`}>
                                                    View Details ↗
                                                </Link>
                                            </div>

                                            <div className="buyer-purchase-meta">
                                                <p>
                                                    <strong>Order ID:</strong> {site.orderId}
                                                </p>

                                                <p>
                                                    <strong>Purchased:</strong>{" "}
                                                    {new Date(
                                                        site.purchaseDate
                                                    ).toLocaleDateString()}
                                                </p>
                                                <button
                                                    className="buyer-download-btn"
                                                    onClick={() => handleDownloadDemo(site)}
                                                >
                                                    ↓ Download Website
                                                </button>
                                            </div>

                                        </div>

                                    </article>
                                ))}

                            </div>

                        ) : (

                            <div className="buyer-empty-state">
                                <div className="buyer-empty-icon">▣</div>

                                <h3>No purchases yet</h3>

                                <p>
                                    Once you purchase a website, it will appear here.
                                </p>

                                <Link to="/shop" className="buyer-empty-btn">
                                    Explore Websites
                                </Link>
                            </div>

                        )}

                    </section>
                )}


                {/* SAVED WEBSITES */}
                {activeTab === "saved" && (
                    <section className="buyer-profile-card">

                        <div className="buyer-section-heading">
                            <div>
                                <h2>Saved Websites</h2>
                                <p>
                                    {savedWebsites.length} saved templates
                                </p>
                            </div>
                        </div>

                        {savedWebsites.length > 0 ? (

                            <div className="buyer-saved-grid">

                                {savedWebsites.map((site) => (
                                    <article
                                        className="buyer-saved-card"
                                        key={site.id}
                                    >

                                        <div className="buyer-saved-image">
                                            <img
                                                src={site.image}
                                                alt={site.title}
                                            />

                                            <button
                                                className="buyer-remove-saved"
                                                onClick={() =>
                                                    removeSaved(site.id)
                                                }
                                                title="Remove from saved"
                                            >
                                                ♥
                                            </button>
                                        </div>

                                        <div className="buyer-saved-content">

                                            <span className="buyer-saved-category">
                                                {site.category}
                                            </span>

                                            <h3>{site.title}</h3>

                                            <div className="buyer-saved-rating">
                                                ★ {site.rating}
                                                <span>
                                                    ({site.reviews} reviews)
                                                </span>
                                            </div>

                                            <div className="buyer-saved-tech">
                                                {site.tech.map((tech) => (
                                                    <span key={tech}>
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="buyer-saved-bottom">
                                                <strong>
                                                    ${site.price}
                                                </strong>

                                                <Link
                                                    to={`/website/${site.id}`}
                                                >
                                                    View Details ↗
                                                </Link>
                                            </div>

                                        </div>

                                    </article>
                                ))}

                            </div>

                        ) : (

                            <div className="buyer-empty-state">
                                <div className="buyer-empty-icon">♡</div>
                                <h3>No saved websites</h3>
                                <p>
                                    Save websites you like to find them later.
                                </p>

                                <Link
                                    to="/shop"
                                    className="buyer-empty-btn"
                                >
                                    Explore Websites
                                </Link>
                            </div>

                        )}

                    </section>
                )}

                {/* ACCOUNT SETTINGS */}
                {activeTab === "settings" && (
                    <section className="buyer-profile-card">

                        <div className="buyer-section-heading">
                            <div>
                                <h2>Account Settings</h2>
                                <p>Edit and manage your account information</p>
                            </div>
                        </div>

                        <form
                            className="buyer-settings-form"
                            onSubmit={handleSaveProfile}
                        >

                            <div className="buyer-settings-grid">

                                <div className="buyer-settings-field">
                                    <label>First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={editData.firstName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="buyer-settings-field">
                                    <label>Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={editData.lastName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>

                                <div className="buyer-settings-field">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        value={user.email || ""}
                                        disabled
                                    />
                                    <small>Email address cannot be changed here.</small>
                                </div>

                                <div className="buyer-settings-field">
                                    <label>Country</label>
                                    <input
                                        type="text"
                                        name="country"
                                        value={editData.country}
                                        onChange={handleInputChange}
                                        placeholder="Enter your country"
                                    />
                                </div>

                                <div className="buyer-settings-field">
                                    <label>Company Name</label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        value={editData.companyName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your company name"
                                    />
                                </div>

                            </div>

                            <div className="buyer-settings-actions">

                                {saveMessage && (
                                    <p className="buyer-settings-success">
                                        ✓ {saveMessage}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="buyer-settings-save-btn"
                                >
                                    Save Changes
                                </button>

                            </div>

                        </form>

                    </section>
                )}

            </main>

        </div>
    );
}

export default Profile;
