
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Checkout.css";

function Checkout() {
    const navigate = useNavigate();

    const checkoutSite = JSON.parse(
        localStorage.getItem("siteMartCheckout") || "null"
    );

    const user = JSON.parse(
        localStorage.getItem("siteMartUser") || "null"
    );

    const [selectedPayment, setSelectedPayment] = useState("card");
    const [paymentStatus, setPaymentStatus] = useState("idle");
    const [errorMessage, setErrorMessage] = useState("");

    if (!checkoutSite) {
        return (
            <div className="checkout-empty">
                <h2>No checkout item found</h2>
                <p>Please select a website before proceeding.</p>
                <Link to="/shop">Explore Websites</Link>
            </div>
        );
    }

    const handlePayment = () => {
        if (!user || !user.email || user.role !== "buyer") {
            setErrorMessage("Please login with a buyer account to continue.");
            return;
        }

        const purchaseKey = `siteMartPurchases_${user.email.toLowerCase()}`;

        const existingPurchases = JSON.parse(
            localStorage.getItem(purchaseKey) || "[]"
        );

        const alreadyPurchased = existingPurchases.some(
            (item) => item.id === checkoutSite.id
        );

        if (alreadyPurchased) {
            setErrorMessage("You have already purchased this website.");
            return;
        }

        setErrorMessage("");
        setPaymentStatus("processing");

        // Demo payment simulation
        setTimeout(() => {
            const latestPurchases = JSON.parse(
                localStorage.getItem(purchaseKey) || "[]"
            );

            const alreadyPurchasedNow = latestPurchases.some(
                (item) => item.id === checkoutSite.id
            );

            if (alreadyPurchasedNow) {
                setPaymentStatus("failed");
                setErrorMessage("This website has already been purchased.");
                return;
            }

            const purchase = {
                ...checkoutSite,
                paymentMethod: selectedPayment,
                paymentStatus: "paid",
                purchaseDate: new Date().toISOString(),
                orderId: `SM-${Date.now()}`,
            };

            localStorage.setItem(
                purchaseKey,
                JSON.stringify([...latestPurchases, purchase])
            );

            localStorage.removeItem("siteMartCheckout");

            setPaymentStatus("success");
        }, 1800);
    };

    // PAYMENT PROCESSING SCREEN
    if (paymentStatus === "processing") {
        return (
            <div className="checkout-result-page">
                <div className="checkout-result-card">

                    <div className="payment-loader"></div>

                    <span className="checkout-label">
                        PAYMENT PROCESSING
                    </span>

                    <h1>Processing your payment</h1>

                    <p>
                        Please wait while we securely process your
                        transaction. Do not refresh or close this page.
                    </p>

                    <div className="processing-order-details">
                        <span>{checkoutSite.title}</span>
                        <strong>${checkoutSite.price} USD</strong>
                    </div>

                </div>
            </div>
        );
    }

    // PAYMENT SUCCESS SCREEN
    if (paymentStatus === "success") {
        const purchasedData = JSON.parse(
            localStorage.getItem(
                `siteMartPurchases_${user.email.toLowerCase()}`
            ) || "[]"
        );

        const currentPurchase = purchasedData.find(
            (item) => item.id === checkoutSite.id
        );

        return (
            <div className="checkout-result-page">
                <div className="checkout-result-card success-card">

                    <div className="payment-success-icon">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M5 12.5L10 17L19 7"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <span className="checkout-label">
                        PAYMENT CONFIRMED
                    </span>

                    <h1>Purchase successful!</h1>

                    <p>
                        Your purchase has been confirmed.
                        Your website is now available in your purchases.
                    </p>

                    <div className="success-order-details">

                        <div>
                            <span>Website</span>
                            <strong>{checkoutSite.title}</strong>
                        </div>

                        <div>
                            <span>Amount Paid</span>
                            <strong>${checkoutSite.price} USD</strong>
                        </div>

                        <div>
                            <span>Order ID</span>
                            <strong>
                                {currentPurchase?.orderId || "Confirmed"}
                            </strong>
                        </div>

                        <div>
                            <span>Payment Method</span>
                            <strong>
                                {selectedPayment === "card"
                                    ? "Card"
                                    : selectedPayment === "wallet"
                                        ? "Digital Wallet"
                                        : "Other Payment"}
                            </strong>
                        </div>

                    </div>

                    <button
                        className="checkout-pay-button success-view-button"
                        onClick={() => navigate("/profile")}
                    >
                        View My Purchases
                    </button>

                    <Link to="/shop" className="checkout-back-link">
                        Continue Exploring
                    </Link>

                </div>
            </div>
        );
    }

    // PAYMENT FAILED SCREEN
    if (paymentStatus === "failed") {
        return (
            <div className="checkout-result-page">
                <div className="checkout-result-card">

                    <div className="payment-failed-icon">!</div>

                    <span className="checkout-label">
                        PAYMENT FAILED
                    </span>

                    <h1>Payment couldn't be completed</h1>

                    <p>
                        {errorMessage ||
                            "Something went wrong during the payment process."}
                    </p>

                    <button
                        className="checkout-pay-button"
                        onClick={() => {
                            setPaymentStatus("idle");
                            setErrorMessage("");
                        }}
                    >
                        Try Again
                    </button>

                    <Link to="/shop" className="checkout-back-link">
                        Back to Explore
                    </Link>

                </div>
            </div>
        );
    }

    return (
        <div className="checkout-page">

            <div className="checkout-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/shop">Explore</Link>
                <span>/</span>
                <span>Checkout</span>
            </div>

            <div className="checkout-header">
                <span className="checkout-label">SECURE CHECKOUT</span>
                <h1>Complete your purchase.</h1>
                <p>
                    Review your order details before completing your purchase.
                </p>
            </div>

            <div className="checkout-layout">

                <div className="checkout-main">

                    {/* BUYER INFORMATION */}

                    <section className="checkout-card">

                        <div className="checkout-card-heading">
                            <span className="checkout-step">01</span>

                            <div>
                                <h2>Buyer Information</h2>
                                <p>Your account details</p>
                            </div>
                        </div>

                        <div className="checkout-user-details">

                            <div className="checkout-field">
                                <label>Name</label>

                                <div className="checkout-input">
                                    {user?.firstName
                                        ? `${user.firstName} ${user.lastName || ""}`
                                        : user?.name || "Buyer"}
                                </div>
                            </div>

                            <div className="checkout-field">
                                <label>Email Address</label>

                                <div className="checkout-input">
                                    {user?.email || "Email not available"}
                                </div>
                            </div>

                        </div>

                    </section>

                    {/* ORDER DETAILS */}

                    <section className="checkout-card">

                        <div className="checkout-card-heading">
                            <span className="checkout-step">02</span>

                            <div>
                                <h2>Order Details</h2>
                                <p>Review your selected website</p>
                            </div>
                        </div>

                        <div className="checkout-product">

                            <div className="checkout-product-image">
                                <img
                                    src={checkoutSite.image}
                                    alt={checkoutSite.title}
                                />
                            </div>

                            <div className="checkout-product-info">

                                <span className="checkout-category">
                                    {checkoutSite.category}
                                </span>

                                <h3>{checkoutSite.title}</h3>

                                <p>{checkoutSite.description}</p>

                                <div className="checkout-tech">
                                    {checkoutSite.tech?.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                            </div>

                        </div>

                    </section>

                    {/* PAYMENT METHODS */}

                    <section className="checkout-card checkout-payment-card">

                        <div className="checkout-card-heading">
                            <span className="checkout-step">03</span>

                            <div>
                                <h2>Payment Method</h2>
                                <p>Select your preferred payment option</p>
                            </div>
                        </div>

                        <div className="checkout-payment-options">

                            <div
                                className={`payment-option ${selectedPayment === "card" ? "selected" : ""}`}
                                onClick={() => setSelectedPayment("card")}
                            >
                                <div className="payment-option-icon">
                                    <i className="fa-regular fa-credit-card"></i>
                                </div>

                                <div className="payment-option-info">
                                    <h3>Credit / Debit Card</h3>
                                    <p>Visa, Mastercard and other cards</p>
                                </div>

                                <div className="payment-option-radio">
                                    {selectedPayment === "card" && <span></span>}
                                </div>
                            </div>

                            <div
                                className={`payment-option ${selectedPayment === "wallet" ? "selected" : ""}`}
                                onClick={() => setSelectedPayment("wallet")}
                            >
                                <div className="payment-option-icon">
                                    <i className="fa-solid fa-wallet"></i>
                                </div>

                                <div className="payment-option-info">
                                    <h3>Digital Wallets</h3>
                                    <p>Apple Pay, Google Pay and more</p>
                                </div>

                                <div className="payment-option-radio">
                                    {selectedPayment === "wallet" && <span></span>}
                                </div>
                            </div>

                            <div
                                className={`payment-option ${selectedPayment === "other" ? "selected" : ""}`}
                                onClick={() => setSelectedPayment("other")}
                            >
                                <div className="payment-option-icon">
                                    <i className="fa-solid fa-globe"></i>
                                </div>

                                <div className="payment-option-info">
                                    <h3>Other Payment Methods</h3>
                                    <p>Local payment options based on your country</p>
                                </div>

                                <div className="payment-option-radio">
                                    {selectedPayment === "other" && <span></span>}
                                </div>
                            </div>

                        </div>

                        <p className="checkout-payment-note">
                            Payment options may vary depending on your
                            country and payment provider.
                        </p>

                        <div className="checkout-demo-payment">

                            <div className="checkout-payment-icon">
                                $
                            </div>

                            <div>
                                <h3>Demo Payment</h3>
                                <p>No real payment will be charged.</p>
                            </div>

                            <span className="checkout-demo-badge">
                                DEMO
                            </span>

                        </div>

                    </section>

                </div>

                {/* ORDER SUMMARY */}

                <aside className="checkout-summary">

                    <div className="checkout-summary-heading">
                        <h2>Order Summary</h2>
                        <span>1 Item</span>
                    </div>

                    <div className="checkout-summary-product">

                        <img
                            src={checkoutSite.image}
                            alt={checkoutSite.title}
                        />

                        <div>
                            <h3>{checkoutSite.title}</h3>
                            <p>{checkoutSite.category}</p>
                        </div>

                    </div>

                    <div className="checkout-price-row">
                        <span>Website Price</span>
                        <span>${checkoutSite.price}</span>
                    </div>

                    <div className="checkout-price-row">
                        <span>Platform Fee</span>
                        <span>$0.00</span>
                    </div>

                    <div className="checkout-price-row">
                        <span>Taxes</span>
                        <span>$0.00</span>
                    </div>

                    <div className="checkout-total-row">
                        <span>Total</span>
                        <strong>${checkoutSite.price} USD</strong>
                    </div>

                    <button
                        className="checkout-pay-button"
                        onClick={handlePayment}
                    >
                        Pay ${checkoutSite.price} USD
                    </button>

                    {errorMessage && (
                        <div className="checkout-inline-error">
                            {errorMessage}
                        </div>
                    )}

                    <div className="checkout-security">
                        <span>✓</span>
                        Secure checkout experience
                    </div>

                    <div className="checkout-summary-note">
                        <span>i</span>
                        <p>
                            By proceeding, you confirm your order details.
                        </p>
                    </div>

                    <Link
                        to={`/website/${checkoutSite.id}`}
                        className="checkout-back-link"
                    >
                        ← Back to website
                    </Link>

                </aside>

            </div>

        </div>
    );
}

export default Checkout;
