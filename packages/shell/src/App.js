import React, { Suspense, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";

const Dashboard = React.lazy(() => import("dashboard/Dashboard"));
const Products = React.lazy(() => import("products/Products"));

function App() {
  const location = useLocation();
  const [error, setError] = useState(null);

  const handleMicroFrontendError = (error, errorInfo) => {
    console.error("Microfrontend error:", error, errorInfo);
    setError(`Failed to load microfrontend: ${error.message}`);
  };

  const LoadingFallback = () => (
    <div className="loading">
      <div>Loading...</div>
    </div>
  );

  const ErrorFallback = ({ error }) => (
    <div className="error">
      <h3>Something went wrong</h3>
      <p>{error}</p>
      <button onClick={() => window.location.reload()}>
        Reload Page
      </button>
    </div>
  );

  return (
    <div className="shell-container">
      <header className="shell-header">
        <nav className="shell-nav">
          <h1>Microfrontend App</h1>
          <Link 
            to="/" 
            className={location.pathname === "/" ? "active" : ""}
          >
            Dashboard
          </Link>
          <Link 
            to="/products" 
            className={location.pathname === "/products" ? "active" : ""}
          >
            Products
          </Link>
        </nav>
      </header>

      <main className="shell-content">
        {error && <ErrorFallback error={error} />}
        
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route 
              path="/" 
              element={
                <React.ErrorBoundary onError={handleMicroFrontendError}>
                  <Dashboard />
                </React.ErrorBoundary>
              } 
            />
            <Route 
              path="/products" 
              element={
                <React.ErrorBoundary onError={handleMicroFrontendError}>
                  <Products />
                </React.ErrorBoundary>
              } 
            />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
