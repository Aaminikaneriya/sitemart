
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Shop.css";

export const websites = [
    {
        id: 1,
        title: "Nexa SaaS Platform",
        category: "SaaS",
        price: 129,
        rating: 4.9,
        reviews: 24,
        tech: ["React", "Tailwind"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
        featured: true,
        responsive: true,
        date: "2026-11-25",
        description: "Modern SaaS dashboard and landing page.",
        demoUrl: "https://your-demo-url.com",
    },
    {
        id: 2,
        title: "Velora Fashion Store",
        category: "E-commerce",
        price: 89,
        rating: 4.8,
        reviews: 18,
        tech: ["HTML", "Bootstrap"],
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
        featured: true,
        responsive: true,
        date: "2026-11-24",
        description: "Elegant fashion ecommerce storefront."
    },
    {
        id: 3,
        title: "Creative Folio",
        category: "Portfolio",
        price: 59,
        rating: 4.7,
        reviews: 12,
        tech: ["React", "CSS"],
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80",
        featured: false,
        responsive: true,
        date: "2026-11-23",
        description: "Creative portfolio for designers."
    },
    {
        id: 4,
        title: "Estate Pro",
        category: "Real Estate",
        price: 149,
        rating: 5.0,
        reviews: 31,
        tech: ["React", "Bootstrap"],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
        featured: true,
        responsive: true,
        date: "2026-11-22",
        description: "Premium real estate website."
    },
    {
        id: 5,
        title: "EduSpace",
        category: "Education",
        price: 99,
        rating: 4.6,
        reviews: 16,
        tech: ["HTML", "CSS"],
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
        featured: false,
        responsive: true,
        date: "2026-11-21",
        description: "Online education platform website."
    },
    {
        id: 6,
        title: "DashFlow Admin",
        category: "Dashboard",
        price: 119,
        rating: 4.9,
        reviews: 27,
        tech: ["React", "Tailwind"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
        featured: false,
        responsive: true,
        date: "2026-11-20",
        description: "Modern analytics dashboard."
    },
    {
        id: 7,
        title: "Foodie Restaurant",
        category: "Restaurant",
        price: 69,
        rating: 4.5,
        reviews: 9,
        tech: ["HTML", "Bootstrap"],
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        featured: false,
        responsive: true,
        date: "2026-11-19",
        description: "Restaurant website with modern design."
    },
    {
        id: 8,
        title: "Startup Landing",
        category: "Landing Page",
        price: 49,
        rating: 4.8,
        reviews: 14,
        tech: ["HTML", "CSS"],
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
        featured: false,
        responsive: true,
        date: "2026-11-18",
        description: "Startup landing page template."
    },
];

const categories = [
    "All Websites",
    "SaaS",
    "E-commerce",
    "Portfolio",
    "Business",
    "Education",
    "Dashboard",
    "Landing Page",
    "Real Estate",
    "Restaurant",
];

const techOptions = ["React", "HTML", "CSS", "Bootstrap", "Tailwind"];

function Shop() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Websites");
    const [selectedTech, setSelectedTech] = useState([]);
    const [priceRange, setPriceRange] = useState("all");
    const [sort, setSort] = useState("newest");
    const activeUser = JSON.parse(localStorage.getItem("siteMartUser") || "null");

    const savedKey = activeUser?.email
        ? `siteMartSaved_${activeUser.email.toLowerCase()}`
        : "siteMartSaved_guest";

    const [favorites, setFavorites] = useState(() => {
        return JSON.parse(localStorage.getItem(savedKey) || "[]");
    });
    useEffect(() => {
        localStorage.setItem(savedKey, JSON.stringify(favorites));
    }, [favorites, savedKey]);
    const [showFavorites, setShowFavorites] = useState(false);
    const [view, setView] = useState("grid");
    const [visibleCount, setVisibleCount] = useState(6);
    const [mobileFilters, setMobileFilters] = useState(false);

    const toggleTech = (tech) => {
        setSelectedTech((prev) =>
            prev.includes(tech)
                ? prev.filter((item) => item !== tech)
                : [...prev, tech]
        );
    };

    const toggleFavorite = (id) => {
        setFavorites((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const clearFilters = () => {
        setSearch("");
        setCategory("All Websites");
        setSelectedTech([]);
        setPriceRange("all");
        setShowFavorites(false);
        setSort("newest");
        setVisibleCount(6);
    };

    const filteredWebsites = useMemo(() => {
        let result = [...websites];

        if (search.trim()) {
            const term = search.toLowerCase();

            result = result.filter((site) =>
                [
                    site.title,
                    site.category,
                    site.description,
                    ...site.tech,
                ].join(" ").toLowerCase().includes(term)
            );
        }

        if (category !== "All Websites") {
            result = result.filter((site) => site.category === category);
        }

        if (selectedTech.length > 0) {
            result = result.filter((site) =>
                selectedTech.every((tech) => site.tech.includes(tech))
            );
        }

        if (priceRange === "under50") {
            result = result.filter((site) => site.price < 50);
        } else if (priceRange === "50to100") {
            result = result.filter(
                (site) => site.price >= 50 && site.price <= 100
            );
        } else if (priceRange === "100to200") {
            result = result.filter(
                (site) => site.price > 100 && site.price <= 200
            );
        } else if (priceRange === "above200") {
            result = result.filter((site) => site.price > 200);
        }

        if (showFavorites) {
            result = result.filter((site) => favorites.includes(site.id));
        }

        if (sort === "newest") {
            result.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (sort === "priceLow") {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === "priceHigh") {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === "rating") {
            result.sort((a, b) => b.rating - a.rating);
        } else if (sort === "popular") {
            result.sort((a, b) => b.reviews - a.reviews);
        }

        return result;
    }, [search, category, selectedTech, priceRange, sort, showFavorites, favorites]);

    const visibleWebsites = filteredWebsites.slice(0, visibleCount);

    return (
        <div className="shop-page">

            {/* SHOP HERO */}
            <section className="shop-hero">
                <div className="shop-hero-content">
                    <span className="shop-eyebrow">THE SITЕMART MARKETPLACE</span>

                    <h1>
                        Find the perfect website
                        <span> for your next idea.</span>
                    </h1>

                    <p>
                        Explore ready-made websites built for businesses,
                        creators and ambitious ideas.
                    </p>

                    <div className="shop-search">
                        <span className="shop-search-icon">⌕</span>

                        <input
                            type="text"
                            placeholder="Search websites, technologies, categories..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setVisibleCount(6);
                            }}
                        />

                        {search && (
                            <button
                                className="shop-search-clear"
                                onClick={() => setSearch("")}
                            >
                                ×
                            </button>
                        )}
                    </div>

                    <div className="shop-hero-meta">
                        <span>Explore curated website templates</span>
                        <span>·</span>
                        <span>Prices in USD</span>
                    </div>
                </div>
            </section>

            {/* CATEGORY CHIPS */}
            <section className="shop-category-strip">
                <div className="shop-category-list">
                    {categories.map((item) => (
                        <button
                            key={item}
                            className={`shop-category-chip ${category === item ? "selected" : ""
                                }`}
                            onClick={() => {
                                setCategory(item);
                                setVisibleCount(6);
                            }}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </section>

            {/* MAIN CONTENT */}
            <section className="shop-main">

                <div className="shop-toolbar-top">
                    <div>
                        <h2>Explore Websites</h2>
                        <p>
                            Discover websites ready for your next project.
                        </p>
                    </div>

                    <button
                        className={`shop-mobile-filter-button ${mobileFilters ? "active" : ""
                            }`}
                        onClick={() => setMobileFilters(!mobileFilters)}
                    >
                        ☷ Filters
                    </button>
                </div>

                <div className="shop-layout">

                    {/* FILTER SIDEBAR */}
                    <aside className={`shop-sidebar ${mobileFilters ? "mobile-open" : ""}`}>
                        <div className="shop-filter-header">
                            <h3>Filters</h3>
                            <button onClick={clearFilters}>Clear all</button>
                        </div>

                        <div className="shop-filter-group">
                            <h4>Category</h4>

                            {categories.slice(1).map((item) => (
                                <label className="shop-filter-option" key={item}>
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={category === item}
                                        onChange={() => setCategory(item)}
                                    />
                                    <span>{item}</span>
                                </label>
                            ))}
                        </div>

                        <div className="shop-filter-group">
                            <h4>Price</h4>

                            {[
                                { label: "Any price", value: "all" },
                                { label: "Under $50", value: "under50" },
                                { label: "$50 – $100", value: "50to100" },
                                { label: "$100 – $200", value: "100to200" },
                                { label: "Above $200", value: "above200" },
                            ].map((item) => (
                                <label className="shop-filter-option" key={item.value}>
                                    <input
                                        type="radio"
                                        name="price"
                                        checked={priceRange === item.value}
                                        onChange={() => setPriceRange(item.value)}
                                    />
                                    <span>{item.label}</span>
                                </label>
                            ))}
                        </div>

                        <div className="shop-filter-group">
                            <h4>Technology</h4>

                            {techOptions.map((tech) => (
                                <label className="shop-filter-option" key={tech}>
                                    <input
                                        type="checkbox"
                                        checked={selectedTech.includes(tech)}
                                        onChange={() => toggleTech(tech)}
                                    />
                                    <span>{tech}</span>
                                </label>
                            ))}
                        </div>

                        <div className="shop-filter-group">
                            <h4>Other</h4>

                            <label className="shop-filter-option">
                                <input
                                    type="checkbox"
                                    checked={showFavorites}
                                    onChange={() => setShowFavorites(!showFavorites)}
                                />
                                <span>My Favorites</span>
                            </label>
                        </div>
                    </aside>

                    {/* RESULTS */}
                    <div className="shop-results">

                        <div className="shop-results-toolbar">
                            <div className="shop-results-count">
                                <strong>{filteredWebsites.length}</strong> websites found
                            </div>

                            <div className="shop-results-actions">
                                <select
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    className="shop-sort"
                                >
                                    <option value="newest">Newest</option>
                                    <option value="popular">Most Popular</option>
                                    <option value="rating">Highest Rated</option>
                                    <option value="priceLow">Price: Low to High</option>
                                    <option value="priceHigh">Price: High to Low</option>
                                </select>

                                <div className="shop-view-toggle">
                                    <button
                                        className={view === "grid" ? "active" : ""}
                                        onClick={() => setView("grid")}
                                        title="Grid view"
                                    >
                                        ▦
                                    </button>

                                    <button
                                        className={view === "list" ? "active" : ""}
                                        onClick={() => setView("list")}
                                        title="List view"
                                    >
                                        ☰
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* WEBSITE CARDS */}
                        {visibleWebsites.length > 0 ? (
                            <div className={`shop-products ${view}`}>
                                {visibleWebsites.map((site) => (
                                    <article className="shop-product-card" key={site.id}>

                                        <div className="shop-product-image">
                                            <img src={site.image} alt={site.title} />

                                            {site.featured && (
                                                <span className="shop-featured-badge">
                                                    Featured
                                                </span>
                                            )}

                                            <button
                                                className={`shop-favorite-button ${favorites.includes(site.id) ? "favorited" : ""
                                                    }`}
                                                onClick={() => toggleFavorite(site.id)}
                                                aria-label="Toggle favorite"
                                            >
                                                {favorites.includes(site.id) ? "♥" : "♡"}
                                            </button>

                                            <Link
                                                to={`/website/${site.id}`}
                                                className="shop-quick-view"
                                            >
                                                View Details ↗
                                            </Link>
                                        </div>

                                        <div className="shop-product-content">

                                            <div className="shop-product-category">
                                                {site.category}
                                            </div>

                                            <h3>{site.title}</h3>

                                            <div className="shop-product-rating">
                                                <span>★</span>
                                                {site.rating}
                                                <span className="shop-reviews">
                                                    ({site.reviews})
                                                </span>
                                            </div>

                                            <div className="shop-product-tech">
                                                {site.tech.map((technology) => (
                                                    <span key={technology}>{technology}</span>
                                                ))}
                                            </div>

                                            <div className="shop-product-bottom">
                                                <strong>${site.price}</strong>

                                                <Link
                                                    to={`/website/${site.id}`}
                                                    className="shop-details-link"
                                                >
                                                    Details <span>↗</span>
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="shop-empty-state">
                                <div className="shop-empty-icon">⌕</div>
                                <h3>No websites found</h3>
                                <p>
                                    Try changing your search or filters to find more websites.
                                </p>
                                <button onClick={clearFilters}>Clear Filters</button>
                            </div>
                        )}

                        {filteredWebsites.length > visibleCount && (
                            <div className="shop-load-more">
                                <button
                                    onClick={() => setVisibleCount((prev) => prev + 6)}
                                >
                                    Load More Websites
                                    <span>↓</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* DEVELOPER CTA */}
            <section className="shop-seller-banner">
                <div className="shop-seller-banner-content">
                    <span>FOR DEVELOPERS</span>
                    <h2>Have a website to sell?</h2>
                    <p>
                        Turn your work into income. List your websites and
                        reach buyers around the world.
                    </p>
                    <Link to="/signup">Start Selling ↗</Link>
                </div>
            </section>
        </div>
    );
}

export default Shop;
