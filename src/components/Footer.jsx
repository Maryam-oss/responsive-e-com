import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white py-4 mt-auto">
            <div className="container">
                <div className="row">
                    <div className="col-md-6 text-center text-md-start">
                        <h5 className="fw-bold">ShopEase</h5>
                        <p className="text-secondary small">Providing the best quality products at affordable prices.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <p className="mb-0 text-secondary">&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
