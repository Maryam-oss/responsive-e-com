import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

const ProductDetails = ({ addToCart }) => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="container my-5 text-center">
                <h3>Product not found</h3>
                <Link to="/products" className="btn btn-primary mt-3">Back to Products</Link>
            </div>
        );
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6 mb-4">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid rounded shadow-sm"
                        style={{ maxHeight: '500px', width: '100%', objectFit: 'cover' }}
                    />
                </div>
                <div className="col-md-6">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                            <li className="breadcrumb-item"><Link to="/products">Products</Link></li>
                            <li className="breadcrumb-item active" aria-current="page">{product.name}</li>
                        </ol>
                    </nav>
                    <h1 className="fw-bold mb-3">{product.name}</h1>
                    <h3 className="text-primary mb-4">${product.price}</h3>
                    <p className="lead text-muted mb-4">{product.description}</p>

                    <div className="d-flex gap-3 mt-5">
                        <button
                            onClick={() => addToCart(product)}
                            className="btn btn-primary btn-lg flex-grow-1"
                        >
                            Add to Cart
                        </button>
                        <Link to="/cart" className="btn btn-outline-dark btn-lg">
                            View Cart
                        </Link>
                    </div>

                    <div className="mt-5 pt-4 border-top">
                        <p className="mb-1 fw-bold"><i className="bi bi-truck me-2"></i> Free Shipping</p>
                        <p className="text-secondary small">Delivery within 3-5 business days</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
