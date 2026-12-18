import "../styles/FeaturedWebsites.css";

const websites = [
    {
        title: "NORD Store",
        category: "E-commerce",
        price: "$129",
        badge: "FEATURED",
        image:
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
    },
    {
        title: "Flow SaaS",
        category: "SaaS",
        price: "$89",
        badge: "POPULAR",
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    },
    {
        title: "Studio Folio",
        category: "Portfolio",
        price: "$59",
        badge: "NEW",
        image:
            "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800",
    },
    {
        title: "Savor Restaurant",
        category: "Restaurant",
        price: "$109",
        badge: "FEATURED",
        image:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    },
    {
        title: "EstatePro",
        category: "Real Estate",
        price: "$149",
        badge: "POPULAR",
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    },
    {
        title: "EduSpace",
        category: "Education",
        price: "$99",
        badge: "NEW",
        image:
            "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800",
    },
];

function WebsiteCard({ website }) {
    return (
        <div className="featured-website-card">

            {/* IMAGE */}
            <div className="featured-website-image">
                <img src={website.image} alt={website.title} />

                <span className="featured-website-badge">
                    {website.badge}
                </span>

                <button
                    className="featured-wishlist"
                    type="button"
                    aria-label="Add to wishlist"
                >
                    <i className="bi bi-heart"></i>
                </button>
            </div>

            {/* CONTENT */}
            <div className="featured-website-content">

                <span className="featured-category">
                    {website.category}
                </span>

                <h3>{website.title}</h3>

                {/* PRICE + BUTTON */}
                <div className="featured-card-bottom">

                    <span className="featured-price">
                        {website.price}
                    </span>

                    <button
                        type="button"
                        className="featured-details-btn"
                    >
                        Details
                        <i className="bi bi-arrow-up-right"></i>
                    </button>

                </div>

            </div>
        </div>
    );
}

function FeaturedWebsites() {
    return (
        <section className="featured-websites-section">

            {/* HEADING */}
            <div className="featured-heading">

                <div>
                    <span className="featured-eyebrow">
                        <span></span>
                        HANDPICKED COLLECTION
                    </span>

                    <h2>
                        Featured <span>Websites.</span>
                    </h2>

                    <p>
                        Explore handpicked websites ready for your next big idea.
                    </p>
                </div>

                <div className="featured-heading-side">
                    <span>Curated for you</span>
                    <i className="bi bi-arrow-down-right"></i>
                </div>

            </div>

            {/* WEBSITE CARDS */}
            <div className="featured-websites-grid">

                {websites.map((website, index) => (
                    <WebsiteCard
                        key={index}
                        website={website}
                    />
                ))}

            </div>

            {/* EXPLORE MORE */}
            <div className="featured-explore-more">

                <a href="Shop">
                    <button type="button">
                    Explore More Websites
                    <i className="bi bi-arrow-up-right"></i>
                </button>
                </a>

            </div>

        </section>
    );
}

export default FeaturedWebsites;