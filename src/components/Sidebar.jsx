import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <div className="bg-white border-end vh-100 p-3 shadow-sm sidebar-fixed">
            <h5 className="fw-bold mb-4 text-primary">Admin Panel</h5>
            <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item mb-2">
                    <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-dark'}`}>
                        <i className="bi bi-speedometer2 me-2"></i>
                        Dashboard
                    </NavLink>
                </li>
                <li className="nav-item mb-2">
                    <NavLink to="/admin/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-dark'}`}>
                        <i className="bi bi-box-seam me-2"></i>
                        Products
                    </NavLink>
                </li>
                <li className="nav-item mb-2">
                    <NavLink to="/admin/orders" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-dark'}`}>
                        <i className="bi bi-cart-check me-2"></i>
                        Orders
                    </NavLink>
                </li>
                <li className="nav-item mb-2">
                    <NavLink to="/admin/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-dark'}`}>
                        <i className="bi bi-people me-2"></i>
                        Users
                    </NavLink>
                </li>
                <hr />
                <li className="nav-item">
                    <NavLink to="/" className="nav-link text-dark">
                        <i className="bi bi-house me-2"></i>
                        Back to Site
                    </NavLink>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;
