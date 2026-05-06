import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import FoodList from './components/FoodList';
import './App.css';

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    setHasSearched(true);
    try {
      const response = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1`
      );
      const data = await response.json();
      
      // Filter out products without a name
      const validProducts = (data.products || []).filter(
        product => product.product_name && product.product_name.trim() !== ''
      );
      
      setResults(validProducts);
    } catch (error) {
      console.error('Error fetching data:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-container">
          <div className="logo-icon"><div className="logo-inner"></div></div>
          <h1 className="title">FoodFacts</h1>
        </div>
        <nav className="header-nav">
          <span>Browse</span>
          <span>Ingredients</span>
          <span>About</span>
        </nav>
      </header>

      <div className="hero-section">
        <h2 className="hero-title">Know your food.</h2>
        <p className="hero-subtitle">Search thousands of products for instant nutrition facts.</p>
      </div>

      <SearchBar onSearch={handleSearch} />
      
      {loading && <p className="loading">Loading products...</p>}
      
      {!loading && !hasSearched && (
        <p className="initial-state">Enter a food product to see its nutritional information.</p>
      )}
      
      {!loading && hasSearched && results.length === 0 && (
        <p className="no-results">No products found. Try a different search term.</p>
      )}
      
      {!loading && results.length > 0 && <FoodList products={results} />}
    </div>
  );
}

export default App;
