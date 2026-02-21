import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Products = ({ addToCart }) => {
    return (
        <div className="container my-5">
            <h2 className="text-center mb-5 fw-bold">Our Collection</h2>
            <div className="row g-4">
                {products.map(product => (
                    <div key={product.id} className="col-lg-4 col-md-6">
                        <ProductCard product={product} addToCart={addToCart} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
