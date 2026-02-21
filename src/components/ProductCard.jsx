import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, addToCart }) => {
    return (
        <div className="card h-100 shadow-sm border-0 transition-hover">
            <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: '200px', objectFit: 'cover' }}
            />
            <div className="card-body d-flex flex-column">
                <h6 className="card-title fw-bold">{product.name}</h6>
                <p className="card-text text-primary fw-semibold">${product.price}</p>
                <div className="mt-auto d-grid gap-2">
                    <Link to={`/product/${product.id}`} className="btn btn-outline-secondary btn-sm">
                        View Details
                    </Link>
                    <button
                        onClick={() => addToCart(product)}
                        className="btn btn-primary btn-sm"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
