import React from 'react';
import Sidebar from '../components/Sidebar';
import { products } from '../data/products';

const AdminDashboard = () => {
    const stats = [
        { title: 'Total Sales', value: '$12,450', icon: 'bi-currency-dollar', color: 'primary' },
        { title: 'Orders', value: '156', icon: 'bi-cart-check', color: 'success' },
        { title: 'Users', value: '1,204', icon: 'bi-people', color: 'info' },
        { title: 'Inventory', value: '48', icon: 'bi-box-seam', color: 'warning' },
    ];

    return (
        <div className="container-fluid p-0">
            <div className="d-flex">
                <Sidebar />
                <main className="flex-grow-1 p-4 bg-light min-vh-100">
                    <div className="mb-4">
                        <h2 className="fw-bold">Dashboard Overview</h2>
                        <p className="text-secondary">Welcome back, Admin!</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="row g-4 mb-5">
                        {stats.map((stat, index) => (
                            <div key={index} className="col-md-6 col-lg-3">
                                <div className="card border-0 shadow-sm rounded-3">
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center mb-3">
                                            <div className={`p-3 rounded-3 bg-${stat.color} bg-opacity-10 text-${stat.color} me-3`}>
                                                <i className={`bi ${stat.icon} fs-4`}></i>
                                            </div>
                                            <h6 className="card-title text-muted mb-0">{stat.title}</h6>
                                        </div>
                                        <h3 className="fw-bold mb-0">{stat.value}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Products Table */}
                    <div className="card border-0 shadow-sm rounded-3">
                        <div className="card-header bg-white border-0 py-3">
                            <div className="d-flex justify-content-between align-items-center">
                                <h5 className="mb-0 fw-bold">Recent Products</h5>
                                <button className="btn btn-primary btn-sm rounded-2">Add New Product</button>
                            </div>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Product</th>
                                        <th>Price</th>
                                        <th>Stock status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map(product => (
                                        <tr key={product.id}>
                                            <td className="text-muted">#00{product.id}</td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <img
                                                        src={product.image}
                                                        alt=""
                                                        className="rounded me-2"
                                                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                                                    />
                                                    <span className="fw-medium">{product.name}</span>
                                                </div>
                                            </td>
                                            <td>${product.price}</td>
                                            <td>
                                                <span className="badge bg-success bg-opacity-10 text-success rounded-pill">In Stock</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-link btn-sm text-dark p-0 me-2"><i className="bi bi-pencil"></i></button>
                                                <button className="btn btn-link btn-sm text-danger p-0"><i className="bi bi-trash"></i></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
