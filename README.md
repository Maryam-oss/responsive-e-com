# ShopEase - React E-Commerce Frontend

A modern, responsive e-commerce frontend built with React.js and Bootstrap 5.

## Project Overview
This project is a conversion of a static HTML e-commerce site into a fully functional React application. It features a dynamic product system, a working cart, and a professional admin dashboard.

## Pages Implemented
- **Home**: Hero section and featured products.
- **Products**: Complete catalog with filtering and search capabilities.
- **Product Details**: Dynamic page showing detailed information for each product.
- **Cart**: Shopping cart with quantity management and total calculation.
- **Login**: User authentication page.
- **Admin Dashboard**: Professional dashboard with sales stats and product management.

## Technologies Used
- **React.js**: Functional components and Hooks (`useState`, `useParams`).
- **React Router DOM**: Dynamic routing and navigation.
- **Bootstrap 5**: Responsive layout and UI components.
- **Bootstrap Icons**: Vector icons for the UI.
- **Vite**: Modern frontend build tool.

## Folder Structure
```
src/
 ├── components/       # Reusable UI components (Navbar, Footer, etc.)
 ├── pages/            # Page-level components
 ├── data/             # Static product data
 ├── App.jsx           # Main application logic and routing
 ├── main.jsx          # Application entry point
 └── index.css         # Global styles
public/
 └── images/           # Product images
```

## Steps to Run
1. **Clone the repository** (if applicable)
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser** at the URL provided by Vite (usually `http://localhost:5173`).
