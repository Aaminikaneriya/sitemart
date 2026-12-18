
import "../styles/Categories.css";

const categories = [
    { name: "E-commerce", icon: "bi-bag", description: "Online stores" },
    { name: "Business", icon: "bi-briefcase", description: "Business websites" },
    { name: "Portfolio", icon: "bi-person-workspace", description: "Creative portfolios" },
    { name: "Landing Pages", icon: "bi-window", description: "Landing page designs" },
    { name: "Education", icon: "bi-mortarboard", description: "Education platforms" },
    { name: "SaaS", icon: "bi-grid-1x2", description: "Software platforms" },
    { name: "Blog", icon: "bi-journal-richtext", description: "Blogs & publishing" },
    { name: "Restaurant", icon: "bi-cup-hot", description: "Food & restaurants" },
    { name: "Real Estate", icon: "bi-house", description: "Property websites" },
    { name: "Healthcare", icon: "bi-heart-pulse", description: "Healthcare websites" },
    { name: "Agency", icon: "bi-buildings", description: "Agency websites" },
    { name: "Entertainment", icon: "bi-play-circle", description: "Media & entertainment" },
];

function CategoryCard({ category }) {
    return (
        <div
            className="category-card"
            role="button"
            tabIndex={0}
            onClick={() => {
                // Future: category explore route
            }}
        >
            <div className="category-card-icon">
                <i className={`bi ${category.icon}`}></i>
            </div>

            <div className="category-card-content">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
            </div>

            <div className="category-card-arrow">
                <i className="bi bi-arrow-up-right"></i>
            </div>
        </div>
    );
}

function Categories() {
    const firstRow = categories.slice(0, 6);
    const secondRow = categories.slice(6, 12);

    return (
        <section className="categories-section">

            <div className="categories-heading">
                <div>
                    <span className="categories-eyebrow">
                        <span className="categories-eyebrow-dot"></span>
                        EXPLORE COLLECTIONS
                    </span>

                    <h2>
                        Explore by <span>Category.</span>
                    </h2>

                    <p>
                        Find the perfect website for every idea,
                        industry and business.
                    </p>
                </div>

                <div className="categories-heading-side">
                    <span>12 curated categories</span>
                    <i className="bi bi-arrow-down-right"></i>
                </div>
            </div>

            {/* ROW 1 */}
            <div className="category-marquee-wrapper">
                <div className="category-marquee-track category-marquee-left">
                    {[...firstRow, ...firstRow].map((category, index) => (
                        <CategoryCard
                            key={`row1-${index}`}
                            category={category}
                        />
                    ))}
                </div>
            </div>

            {/* ROW 2 */}
            <div className="category-marquee-wrapper">
                <div className="category-marquee-track category-marquee-right">
                    {[...secondRow, ...secondRow].map((category, index) => (
                        <CategoryCard
                            key={`row2-${index}`}
                            category={category}
                        />
                    ))}
                </div>
            </div>

            <div className="categories-bottom">
                <span>
                    <i className="bi bi-stars"></i>
                    Explore websites across different industries
                </span>

                <button type="button" className="categories-all-btn">
                    Explore All Categories
                    <i className="bi bi-arrow-up-right"></i>
                </button>
            </div>

        </section>
    );
}

export default Categories;
