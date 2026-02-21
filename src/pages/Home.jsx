import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = ({ addToCart }) => {
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="bg-dark text-white py-5 mb-5 text-center">
                <div className="container">
                    <h1 className="display-4 fw-bold">Elevate Your Lifestyle</h1>
                    <p className="lead">Discover premium tech and fashion essentials at ShopEase.</p>
                    <Link to="/products" className="btn btn-primary btn-lg mt-3">Shop Now</Link>
                </div>
            </section>

            {/* Featured Products */}
            <section className="container mb-5">
                <h2 className="text-center mb-4 fw-bold">Featured Products</h2>
                <div className="row g-4">
                    {featuredProducts.map(product => (
                        <div key={product.id} className="col-lg-4 col-md-6">
                            <ProductCard product={product} addToCart={addToCart} />
                        </div>
                    ))}
                </div>
            </section>

            {/* Promotions */}
            <section className="bg-light py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 text-center text-md-start">
                            <h2 className="fw-bold">New Season Arrivals</h2>
                            <p className="text-muted">Stay ahead of the curve with our latest selection of gadgets and accessories.</p>
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            <Link to="/products" className="btn btn-outline-dark">Explore All Products</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
