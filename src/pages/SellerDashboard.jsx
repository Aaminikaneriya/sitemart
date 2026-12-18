
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SellerDashboard.css";

function SellerDashboard() {
    const [activeMenu, setActiveMenu] = useState("Overview");
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);

    const [websiteSearch, setWebsiteSearch] = useState("");
    const [websiteFilter, setWebsiteFilter] = useState("All");
    const [editingWebsite, setEditingWebsite] = useState(null);
    const [editForm, setEditForm] = useState({
        name: "",
        category: "",
        price: "",
        status: "",
        sales: 0
    });

    const navigate = useNavigate();

    const menuItems = [
        { name: "Overview", icon: "bi-grid" },
        { name: "My Websites", icon: "bi-window" },
        { name: "Add Website", icon: "bi-plus-square" },
        { name: "Sales", icon: "bi-cart-check" },
        { name: "Earnings", icon: "bi-wallet2" },
        { name: "Profile", icon: "bi-person" },
    ];

    const stats = [
        {
            title: "Total Listings",
            value: "08",
            change: "+2 this month",
            icon: "bi-window",
        },
        {
            title: "Total Sales",
            value: "12",
            change: "+4 this month",
            icon: "bi-cart-check",
        },
        {
            title: "Total Earnings",
            value: "$1,240",
            change: "+18.5%",
            icon: "bi-wallet2",
        },
        {
            title: "Website Views",
            value: "2,845",
            change: "+12.8%",
            icon: "bi-eye",
        },
    ];

    const [websites, setWebsites] = useState(() => {
        const savedWebsites = localStorage.getItem("siteMartSellerWebsites");

        if (savedWebsites) {
            return JSON.parse(savedWebsites);
        }

        return [
            { name: "Nexa SaaS Platform", category: "SaaS", price: "$129", status: "Active", sales: 5 },
            { name: "Velora Fashion Store", category: "E-commerce", price: "$89", status: "Active", sales: 3 },
            { name: "Creative Folio", category: "Portfolio", price: "$59", status: "Pending", sales: 2 },
        ];
    });


    // Dropdown navigation
    const handleDropdownNavigation = (path) => {
        setProfileMenuOpen(false);
        navigate(path);
    };

    // Temporary frontend logout
    const handleLogout = () => {
        localStorage.removeItem("siteMartUser");
        localStorage.removeItem("user");
        localStorage.removeItem("loggedInUser");

        setProfileMenuOpen(false);

        window.dispatchEvent(new Event("siteMartAuthChange"));

        navigate("/");
    };


    // SAVE WEBSITES TO LOCAL STORAGE
    useEffect(() => {
        localStorage.setItem(
            "siteMartSellerWebsites",
            JSON.stringify(websites)
        );
    }, [websites]);


    return (
        <div className="seller-dashboard">

            {/* SIDEBAR */}
            <aside className="seller-sidebar">

                <div className="seller-logo">
                    <span className="seller-logo-icon">S</span>
                    <span>SiteMart</span>
                </div>

                <div className="seller-sidebar-label">
                    SELLER PANEL
                </div>

                <nav className="seller-nav">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            className={`seller-nav-item ${activeMenu === item.name ? "active" : ""
                                }`}
                            onClick={() => setActiveMenu(item.name)}
                        >
                            <i className={`bi ${item.icon}`}></i>
                            <span>{item.name}</span>

                            {item.name === "Add Website" && (
                                <span className="seller-nav-plus">+</span>
                            )}
                        </button>
                    ))}
                </nav>

                {/* SIDEBAR PROFILE */}
                <div className="seller-sidebar-bottom">

                    <div className="seller-sidebar-profile">

                        <div className="seller-avatar">AK</div>

                        <div className="seller-sidebar-profile-info">
                            <h4>Alex Developer</h4>
                            <p>Seller Account</p>
                        </div>

                        {/* THREE DOT BUTTON */}
                        <button
                            className="seller-profile-menu-button"
                            onClick={() =>
                                setProfileMenuOpen(!profileMenuOpen)
                            }
                            aria-label="Open profile menu"
                        >
                            <i className="bi bi-three-dots"></i>
                        </button>

                        {/* THREE DOT DROPDOWN */}
                        {profileMenuOpen && (
                            <div className="seller-profile-dropdown">

                                <button
                                    className="seller-profile-dropdown-item"
                                    onClick={() =>
                                        handleDropdownNavigation("/profile")
                                    }
                                >
                                    <i className="bi bi-person"></i>
                                    <span>View Profile</span>
                                </button>

                                <button
                                    className="seller-profile-dropdown-item"
                                    onClick={() =>
                                        handleDropdownNavigation("/shop")
                                    }
                                >
                                    <i className="bi bi-compass"></i>
                                    <span>Explore Websites</span>
                                </button>

                                <button
                                    className="seller-profile-dropdown-item"
                                    onClick={() =>
                                        handleDropdownNavigation("/how-it-works")
                                    }
                                >
                                    <i className="bi bi-book"></i>
                                    <span>How It Works</span>
                                </button>

                                <button
                                    className="seller-profile-dropdown-item"
                                    onClick={() =>
                                        handleDropdownNavigation("/pricing")
                                    }
                                >
                                    <i className="bi bi-tag"></i>
                                    <span>Pricing</span>
                                </button>

                                <button
                                    className="seller-profile-dropdown-item"
                                    onClick={() =>
                                        handleDropdownNavigation("/contact")
                                    }
                                >
                                    <i className="bi bi-envelope"></i>
                                    <span>Contact</span>
                                </button>

                                <div className="seller-profile-dropdown-divider"></div>

                                <button
                                    className="seller-profile-dropdown-item seller-logout-item"
                                    onClick={handleLogout}
                                >
                                    <i className="bi bi-box-arrow-right"></i>
                                    <span>Logout</span>
                                </button>

                            </div>
                        )}

                    </div>

                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="seller-main">

                {/* TOPBAR */}
                <header className="seller-topbar">

                    <div>
                        <p className="seller-breadcrumb">
                            Seller Panel / {activeMenu}
                        </p>
                        <h1>{activeMenu}</h1>
                    </div>

                    <div className="seller-topbar-actions">

                        <button className="seller-icon-button">
                            <i className="bi bi-search"></i>
                        </button>

                        <button className="seller-icon-button">
                            <i className="bi bi-bell"></i>
                            <span className="seller-notification-dot"></span>
                        </button>

                        <div className="seller-topbar-user">
                            <div className="seller-avatar">AK</div>
                        </div>

                    </div>

                </header>

                {/* OVERVIEW */}
                {activeMenu === "Overview" && (
                    <div className="seller-content">

                        <div className="seller-welcome">
                            <div>
                                <h2>Welcome back, Alex 👋</h2>
                                <p>
                                    Here's what's happening with your marketplace account.
                                </p>
                            </div>

                            <button
                                className="seller-add-listing-btn"
                                onClick={() => setActiveMenu("Add Website")}
                            >
                                <i className="bi bi-plus-lg"></i>
                                Add New Website
                            </button>
                        </div>

                        {/* STATS */}
                        <div className="seller-stats-grid">

                            {stats.map((stat, index) => (
                                <div className="seller-stat-card" key={index}>

                                    <div className="seller-stat-top">
                                        <div className="seller-stat-icon">
                                            <i className={`bi ${stat.icon}`}></i>
                                        </div>

                                        <span className="seller-stat-more">
                                            <i className="bi bi-three-dots"></i>
                                        </span>
                                    </div>

                                    <p className="seller-stat-title">
                                        {stat.title}
                                    </p>

                                    <h2>{stat.value}</h2>

                                    <span className="seller-stat-change">
                                        <i className="bi bi-arrow-up-right"></i>
                                        {stat.change}
                                    </span>

                                </div>
                            ))}

                        </div>

                        {/* CONTENT GRID */}
                        <div className="seller-dashboard-grid">

                            {/* PERFORMANCE */}
                            <div className="seller-panel seller-performance">

                                <div className="seller-panel-header">
                                    <div>
                                        <h3>Performance Overview</h3>
                                        <p>Track your marketplace activity</p>
                                    </div>

                                    <select className="seller-period-select">
                                        <option>Last 7 days</option>
                                        <option>Last 30 days</option>
                                        <option>Last 12 months</option>
                                    </select>
                                </div>

                                <div className="seller-chart-placeholder">

                                    <div className="seller-chart-info">
                                        <span>Revenue</span>
                                        <h2>$840.00</h2>
                                        <small>
                                            <i className="bi bi-arrow-up-right"></i>
                                            18.5% vs last month
                                        </small>
                                    </div>

                                    <div className="seller-chart-bars">
                                        {[45, 70, 55, 85, 50, 95, 65, 78, 48, 88, 60, 100].map(
                                            (height, index) => (
                                                <div
                                                    key={index}
                                                    className="seller-chart-bar"
                                                    style={{ height: `${height}%` }}
                                                ></div>
                                            )
                                        )}
                                    </div>

                                    <div className="seller-chart-labels">
                                        <span>Mon</span>
                                        <span>Tue</span>
                                        <span>Wed</span>
                                        <span>Thu</span>
                                        <span>Fri</span>
                                        <span>Sat</span>
                                        <span>Sun</span>
                                    </div>

                                </div>

                            </div>

                            {/* QUICK ACTIONS */}
                            <div className="seller-panel seller-quick-panel">

                                <div className="seller-panel-header">
                                    <div>
                                        <h3>Quick Actions</h3>
                                        <p>Manage your marketplace</p>
                                    </div>
                                </div>

                                <button
                                    className="seller-quick-action"
                                    onClick={() => setActiveMenu("Add Website")}
                                >
                                    <div className="seller-quick-icon">
                                        <i className="bi bi-plus-circle"></i>
                                    </div>

                                    <div>
                                        <h4>Add New Website</h4>
                                        <p>List your website for sale</p>
                                    </div>

                                    <i className="bi bi-arrow-up-right"></i>
                                </button>

                                <button
                                    className="seller-quick-action"
                                    onClick={() => setActiveMenu("My Websites")}
                                >
                                    <div className="seller-quick-icon">
                                        <i className="bi bi-window"></i>
                                    </div>

                                    <div>
                                        <h4>Manage Listings</h4>
                                        <p>View and edit websites</p>
                                    </div>

                                    <i className="bi bi-arrow-up-right"></i>
                                </button>

                                <button
                                    className="seller-quick-action"
                                    onClick={() => setActiveMenu("Earnings")}
                                >
                                    <div className="seller-quick-icon">
                                        <i className="bi bi-wallet2"></i>
                                    </div>

                                    <div>
                                        <h4>View Earnings</h4>
                                        <p>Track your income</p>
                                    </div>

                                    <i className="bi bi-arrow-up-right"></i>
                                </button>

                            </div>

                        </div>

                        {/* LISTINGS */}
                        <div className="seller-panel seller-listings-panel">

                            <div className="seller-panel-header">

                                <div>
                                    <h3>Recent Listings</h3>
                                    <p>Your recently added websites</p>
                                </div>

                                <button
                                    className="seller-view-all"
                                    onClick={() => setActiveMenu("My Websites")}
                                >
                                    View All <i className="bi bi-arrow-right"></i>
                                </button>

                            </div>

                            <div className="seller-table-wrapper">

                                <table className="seller-table">

                                    <thead>
                                        <tr>
                                            <th>Website</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Sales</th>
                                            <th>Status</th>
                                            <th></th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {websites.map((site, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <div className="seller-website-cell">
                                                        <div className="seller-website-thumbnail">
                                                            <i className="bi bi-globe"></i>
                                                        </div>

                                                        <span>{site.name}</span>
                                                    </div>
                                                </td>

                                                <td>{site.category}</td>

                                                <td className="seller-price">
                                                    {site.price}
                                                </td>

                                                <td>{site.sales}</td>

                                                <td>
                                                    <span
                                                        className={`seller-status ${site.status === "Active"
                                                            ? "active-status"
                                                            : "pending-status"
                                                            }`}
                                                    >
                                                        {site.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <div className="seller-website-actions">

                                                        {/* EDIT BUTTON */}
                                                        <button
                                                            className="seller-edit-btn"
                                                            title="Edit Website"
                                                            onClick={() => {
                                                                setEditingWebsite(site);
                                                                setEditForm({ ...site });
                                                            }}
                                                        >
                                                            <i className="bi bi-pencil-square"></i>
                                                        </button>

                                                        {/* DELETE BUTTON */}
                                                        <button
                                                            className="seller-table-more seller-delete-btn"
                                                            title="Delete Website"
                                                            onClick={() => {
                                                                const confirmDelete = window.confirm(
                                                                    `Are you sure you want to delete ${site.name}?`
                                                                );

                                                                if (confirmDelete) {
                                                                    setWebsites((prev) =>
                                                                        prev.filter((item) => item.name !== site.name)
                                                                    );
                                                                }
                                                            }}
                                                        >
                                                            <i className="bi bi-trash3"></i>
                                                        </button>

                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>
                )}

                {/* MY WEBSITES */}
                {activeMenu === "My Websites" && (
                    <div className="seller-content">

                        <div className="seller-content-header">
                            <div>
                                <h1>My Websites</h1>
                                <p>Manage, track and update your website listings.</p>
                            </div>

                            <button
                                className="seller-add-listing-btn"
                                onClick={() => setActiveMenu("Add Website")}
                            >
                                <i className="bi bi-plus-lg"></i>
                                Add Website
                            </button>
                        </div>

                        <div className="seller-website-stats">
                            <div className="seller-stat-card">
                                <h3>Total Websites</h3>
                                <h2>{websites.length}</h2>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Active</h3>
                                <h2>
                                    {websites.filter(site => site.status === "Active").length}
                                </h2>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Pending</h3>
                                <h2>
                                    {websites.filter(site => site.status === "Pending").length}
                                </h2>
                            </div>
                        </div>

                        <div className="seller-content-card">

                            <div className="seller-website-toolbar">

                                <div className="seller-website-search">
                                    <i className="bi bi-search"></i>

                                    <input
                                        type="text"
                                        placeholder="Search websites..."
                                        value={websiteSearch}
                                        onChange={(e) => setWebsiteSearch(e.target.value)}
                                    />
                                </div>

                                <select
                                    value={websiteFilter}
                                    onChange={(e) => setWebsiteFilter(e.target.value)}
                                    className="seller-website-filter"
                                >
                                    <option value="All">All Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Pending">Pending</option>
                                </select>

                            </div>

                            <div className="seller-table-header">
                                <h3>Your Listings</h3>
                            </div>

                            <div className="seller-table-wrapper">
                                <table className="seller-table">

                                    <thead>
                                        <tr>
                                            <th>Website</th>
                                            <th>Category</th>
                                            <th>Price</th>
                                            <th>Sales</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {websites
                                            .filter((site) =>
                                                site.name.toLowerCase().includes(websiteSearch.toLowerCase())
                                            )
                                            .filter((site) =>
                                                websiteFilter === "All" ? true : site.status === websiteFilter
                                            )
                                            .map((site, index) => (
                                                <tr key={index}>
                                                    <td>
                                                        <div className="seller-website-cell">
                                                            <div className="seller-website-thumbnail">
                                                                <i className="bi bi-globe"></i>
                                                            </div>
                                                            <span>{site.name}</span>
                                                        </div>
                                                    </td>

                                                    <td>{site.category}</td>

                                                    <td className="seller-price">
                                                        {site.price}
                                                    </td>

                                                    <td>{site.sales}</td>

                                                    <td>
                                                        <span
                                                            className={`seller-status ${site.status === "Active"
                                                                ? "active-status"
                                                                : "pending-status"
                                                                }`}
                                                        >
                                                            {site.status}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <button className="seller-table-more">
                                                            <i className="bi bi-three-dots"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                    </tbody>

                                </table>
                            </div>

                        </div>

                    </div>
                )}

                {/* ADD WEBSITE */}
                {activeMenu === "Add Website" && (
                    <div className="seller-content">

                        <div className="seller-content-header">
                            <div>
                                <h1>Add New Website</h1>
                                <p>Submit your website to the SiteMart marketplace.</p>
                            </div>
                        </div>

                        <div className="seller-content-card seller-add-website-form">

                            <div className="seller-edit-field">
                                <label>Website Name</label>
                                <input type="text" placeholder="Enter website name" />
                            </div>

                            <div className="seller-edit-field">
                                <label>Category</label>
                                <select defaultValue="">
                                    <option value="" disabled>Select category</option>
                                    <option>SaaS</option>
                                    <option>E-commerce</option>
                                    <option>Portfolio</option>
                                    <option>Blog</option>
                                    <option>Business</option>
                                    <option>Landing Page</option>
                                    <option>Education</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="seller-edit-field">
                                <label>Website Price (USD)</label>
                                <input type="number" placeholder="Enter price in USD" />
                            </div>

                            <div className="seller-edit-field">
                                <label>Website URL</label>
                                <input type="text" placeholder="https://yourwebsite.com" />
                            </div>

                            <div className="seller-edit-field">
                                <label>Preview Image URL</label>
                                <input type="text" placeholder="Paste website preview image URL" />
                            </div>

                            <div className="seller-edit-field">
                                <label>Description</label>
                                <textarea
                                    rows="5"
                                    placeholder="Describe your website..."
                                ></textarea>
                            </div>

                            <div className="seller-edit-field">
                                <label>Tech Stack</label>
                                <input
                                    type="text"
                                    placeholder="React, HTML, CSS, Bootstrap..."
                                />
                            </div>

                            <button className="seller-edit-save">
                                <i className="bi bi-plus-lg"></i>
                                Submit Listing
                            </button>

                        </div>
                    </div>
                )}


                {/* PROFILE PAGE */}
                {activeMenu === "Profile" && (
                    <div className="seller-content">

                        <div className="seller-content-header">
                            <div>
                                <h1>My Profile</h1>
                                <p>Manage your personal information and account settings.</p>
                            </div>
                        </div>

                        <div className="seller-profile-layout">

                            {/* PROFILE CARD */}
                            <div className="seller-profile-card">

                                <div className="seller-profile-avatar">
                                    AK
                                </div>

                                <h2>Alex Developer</h2>
                                <p>Seller Account</p>

                                <span className="seller-profile-badge">
                                    <i className="bi bi-patch-check-fill"></i>
                                    Verified Seller
                                </span>

                            </div>

                            {/* PROFILE FORM */}
                            <div className="seller-content-card seller-profile-form">

                                <div className="seller-table-header">
                                    <h3>Personal Information</h3>
                                </div>

                                <div className="seller-profile-fields">

                                    <div className="seller-edit-field">
                                        <label>Full Name</label>
                                        <input type="text" defaultValue="Alex Developer" />
                                    </div>

                                    <div className="seller-edit-field">
                                        <label>Email Address</label>
                                        <input type="email" defaultValue="alex@example.com" />
                                    </div>

                                    <div className="seller-edit-field">
                                        <label>Phone Number</label>
                                        <input type="tel" placeholder="Enter phone number" />
                                    </div>

                                    <div className="seller-edit-field">
                                        <label>Location</label>
                                        <input type="text" placeholder="Enter your location" />
                                    </div>

                                    <div className="seller-edit-field seller-profile-full">
                                        <label>Bio</label>
                                        <textarea
                                            rows="4"
                                            placeholder="Tell buyers about yourself..."
                                        ></textarea>
                                    </div>

                                    <div className="seller-profile-full">
                                        <button className="seller-edit-save">
                                            <i className="bi bi-check-lg"></i>
                                            Save Changes
                                        </button>
                                    </div>

                                </div>

                                <div className="seller-profile-divider"></div>

                                <div className="seller-table-header">
                                    <h3>Account Security</h3>
                                </div>

                                <div className="seller-profile-fields">

                                    <div className="seller-edit-field">
                                        <label>Current Password</label>
                                        <input type="password" placeholder="Enter current password" />
                                    </div>

                                    <div className="seller-edit-field">
                                        <label>New Password</label>
                                        <input type="password" placeholder="Enter new password" />
                                    </div>

                                    <div className="seller-profile-full">
                                        <button className="seller-edit-save">
                                            Update Password
                                        </button>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>
                )}

                {/* OTHER MENU PLACEHOLDERS */}

                {/* SALES PAGE */}
                {activeMenu === "Sales" && (
                    <div className="seller-content">

                        <div className="seller-content-header">
                            <div>
                                <h1>Sales & Orders</h1>
                                <p>Track your website sales and customer orders.</p>
                            </div>
                        </div>

                        {/* SALES STATS */}
                        <div className="seller-website-stats">

                            <div className="seller-stat-card">
                                <h3>Total Orders</h3>
                                <h2>24</h2>
                                <p>All time orders</p>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Completed</h3>
                                <h2>18</h2>
                                <p>Successfully delivered</p>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Pending</h3>
                                <h2>4</h2>
                                <p>Awaiting completion</p>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Cancelled</h3>
                                <h2>2</h2>
                                <p>Cancelled orders</p>
                            </div>

                        </div>

                        {/* SALES TABLE */}
                        <div className="seller-content-card">

                            <div className="seller-table-header">
                                <h3>Recent Orders</h3>
                            </div>

                            <div className="seller-table-wrapper">
                                <table className="seller-table">

                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Buyer</th>
                                            <th>Website</th>
                                            <th>Amount</th>
                                            <th>Date</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>#SM1001</td>
                                            <td>John Smith</td>
                                            <td>Nexa SaaS Platform</td>
                                            <td className="seller-price">$129</td>
                                            <td>02 Dec 2026</td>
                                            <td>
                                                <span className="seller-status active-status">
                                                    Completed
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>#SM1002</td>
                                            <td>Emma Wilson</td>
                                            <td>Velora Fashion Store</td>
                                            <td className="seller-price">$89</td>
                                            <td>01 Dec 2026</td>
                                            <td>
                                                <span className="seller-status pending-status">
                                                    Pending
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>#SM1003</td>
                                            <td>David Brown</td>
                                            <td>Creative Folio</td>
                                            <td className="seller-price">$59</td>
                                            <td>30 Nov 2026</td>
                                            <td>
                                                <span className="seller-status active-status">
                                                    Completed
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>#SM1004</td>
                                            <td>Sophia Lee</td>
                                            <td>Nexa SaaS Platform</td>
                                            <td className="seller-price">$129</td>
                                            <td>28 Nov 2026</td>
                                            <td>
                                                <span className="seller-status cancelled-status">
                                                    Cancelled
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>

                                </table>
                            </div>

                        </div>

                    </div>
                )}


                {/* EARNINGS PAGE */}
                {activeMenu === "Earnings" && (
                    <div className="seller-content">

                        <div className="seller-content-header">
                            <div>
                                <h1>My Earnings</h1>
                                <p>Track your revenue, balance and payouts.</p>
                            </div>

                            <button className="seller-add-listing-btn">
                                <i className="bi bi-wallet2"></i>
                                Withdraw Funds
                            </button>
                        </div>

                        {/* EARNINGS STATS */}
                        <div className="seller-website-stats">

                            <div className="seller-stat-card">
                                <h3>Total Earnings</h3>
                                <h2>$2,450.00</h2>
                                <p>Lifetime revenue</p>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Available Balance</h3>
                                <h2>$1,850.00</h2>
                                <p>Ready for withdrawal</p>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Pending Payments</h3>
                                <h2>$400.00</h2>
                                <p>Awaiting clearance</p>
                            </div>

                            <div className="seller-stat-card">
                                <h3>Total Withdrawn</h3>
                                <h2>$200.00</h2>
                                <p>Successfully paid</p>
                            </div>

                        </div>

                        {/* EARNINGS TRANSACTIONS */}
                        <div className="seller-content-card">

                            <div className="seller-table-header">
                                <h3>Recent Transactions</h3>
                            </div>

                            <div className="seller-table-wrapper">
                                <table className="seller-table">

                                    <thead>
                                        <tr>
                                            <th>Transaction ID</th>
                                            <th>Website</th>
                                            <th>Date</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td>#TR1001</td>
                                            <td>Nexa SaaS Platform</td>
                                            <td>02 Dec 2026</td>
                                            <td className="seller-price">+$129</td>
                                            <td>
                                                <span className="seller-status active-status">
                                                    Completed
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>#TR1002</td>
                                            <td>Velora Fashion Store</td>
                                            <td>01 Dec 2026</td>
                                            <td className="seller-price">+$89</td>
                                            <td>
                                                <span className="seller-status pending-status">
                                                    Pending
                                                </span>
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>#TR1003</td>
                                            <td>Creative Folio</td>
                                            <td>30 Nov 2026</td>
                                            <td className="seller-price">+$59</td>
                                            <td>
                                                <span className="seller-status active-status">
                                                    Completed
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>

                                </table>
                            </div>

                        </div>

                    </div>
                )}


                {/* EDIT WEBSITE MODAL */}
                {editingWebsite && (
                    <div className="seller-modal-overlay">
                        <div className="seller-edit-modal">

                            <h2>Edit Website</h2>
                            <p>Update your website listing details.</p>

                            <div className="seller-edit-field">
                                <label>Website Name</label>
                                <input
                                    type="text"
                                    value={editForm.name}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            name: e.target.value
                                        })
                                    }
                                />
                            </div>

                            <div className="seller-edit-field">
                                <label>Category</label>
                                <input
                                    type="text"
                                    value={editForm.category}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            category: e.target.value
                                        })
                                    }
                                />
                            </div>

                            <div className="seller-edit-field">
                                <label>Price</label>
                                <input
                                    type="text"
                                    value={editForm.price}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            price: e.target.value
                                        })
                                    }
                                />
                            </div>

                            <div className="seller-edit-field">
                                <label>Status</label>
                                <select
                                    value={editForm.status}
                                    onChange={(e) =>
                                        setEditForm({
                                            ...editForm,
                                            status: e.target.value
                                        })
                                    }
                                >
                                    <option value="Active">Active</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </div>

                            <div className="seller-modal-actions">
                                <button
                                    className="seller-cancel-btn"
                                    onClick={() => setEditingWebsite(null)}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="seller-edit-save"
                                    onClick={() => {
                                        setWebsites(prev =>
                                            prev.map(item =>
                                                item === editingWebsite
                                                    ? { ...item, ...editForm }
                                                    : item
                                            )
                                        );

                                        setEditingWebsite(null);
                                    }}
                                >
                                    Save Changes
                                </button>
                            </div>

                        </div>
                    </div>
                )}


            </main>

        </div>
    );
}

export default SellerDashboard;
