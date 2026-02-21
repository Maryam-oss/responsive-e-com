import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminDashboard from './pages/AdminDashboard'
import './App.css'

function App() {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === product.id);
            if (existingItem) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });

        console.log(`${product.name} added to cart!`);
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, amount) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + amount);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <Router>
            <div className="App d-flex flex-column min-vh-100">
                <Routes>
                    {/* Admin routes usually don't have the main Navbar/Footer */}
                    <Route path="/admin/*" element={<AdminDashboard />} />

                    <Route path="*" element={
                        <>
                            <Navbar cartCount={cartCount} />
                            <main className="flex-grow-1">
                                <Routes>
                                    <Route path="/" element={<Home addToCart={addToCart} />} />
                                    <Route path="/products" element={<Products addToCart={addToCart} />} />
                                    <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
                                    <Route path="/cart" element={<Cart
                                        cartItems={cartItems}
                                        updateQuantity={updateQuantity}
                                        removeFromCart={removeFromCart}
                                    />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/signup" element={<Signup />} />
                                </Routes>
                            </main>
                            <Footer />
                        </>
                    } />
                </Routes>
            </div>
        </Router>
    )
}

export default App
