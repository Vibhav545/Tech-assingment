import React from 'react';

const DrinkbleLuxuryLandingPage = () => {
    return (
        <div className="landing-page">
            <header className="header">
                <h1>Drinkble Luxury Water</h1>
            </header>
            <main className="content">
                <section className="hero">
                    <h2>Experience the Taste of Luxury</h2>
                    <p>Unleash the power of pure water with Drinkble Luxury.</p>
                </section>
                <section className="features">
                    <h3>Why Choose Us?</h3>
                    <ul>
                        <li>Premium Quality</li>
                        <li>Eco-Friendly Bottles</li>
                        <li>Delicious Flavors</li>
                    </ul>
                </section>
            </main>
            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Drinkble Luxury. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default DrinkbleLuxuryLandingPage;