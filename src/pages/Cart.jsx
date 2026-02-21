import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cartItems, updateQuantity, removeFromCart }) => {
    const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (cartItems.length === 0) {
        return (
            <div className="container my-5 text-center">
                <h2 className="mb-4">Your cart is empty</h2>
                <Link to="/products" className="btn btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container my-5">
            <h2 className="mb-4 fw-bold">Shopping Cart</h2>
            <div className="row">
                <div className="col-lg-8">
                    <div className="card shadow-sm border-0">
                        <div className="table-responsive">
                            <table className="table align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>Product</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map(item => (
                                        <tr key={item.id}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                                        className="rounded me-3"
                                                    />
                                                    <span className="fw-semibold">{item.name}</span>
                                                </div>
                                            </td>
                                            <td>${item.price}</td>
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                    >-</button>
                                                    <span>{item.quantity}</span>
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                    >+</button>
                                                </div>
                                            </td>
                                            <td>${item.price * item.quantity}</td>
                                            <td>
                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 mt-4 mt-lg-0">
                    <div className="card shadow-sm border-0 p-4">
                        <h4 className="fw-bold mb-4">Summary</h4>
                        <div className="d-flex justify-content-between mb-2">
                            <span>Subtotal</span>
                            <span className="fw-bold">${totalPrice}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-4">
                            <span>Shipping</span>
                            <span className="text-success fw-bold">Free</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between mb-4">
                            <span className="h5 fw-bold">Total</span>
                            <span className="h5 fw-bold text-primary">${totalPrice}</span>
                        </div>
                        <button className="btn btn-primary w-100 btn-lg shadow">
                            Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
