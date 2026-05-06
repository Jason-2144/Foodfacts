import React from 'react';

const FoodCard = ({ product }) => {
  const fallbackImage = 'https://via.placeholder.com/400x300?text=No+Image';

  // Safely extract properties
  const imageUrl = product?.image_url || fallbackImage;
  const productName = product?.product_name || 'Unknown Product';
  const brand = product?.brands || 'Unknown Brand';
  
  // Nutriments safely
  const nutriments = product?.nutriments || {};
  const calories = nutriments['energy-kcal_100g'] || nutriments['energy-kcal'] || 'N/A';
  const protein = nutriments?.proteins_100g || 'N/A';
  const carbs = nutriments?.carbohydrates_100g || 'N/A';
  const fat = nutriments?.fat_100g || 'N/A';

  return (
    <div className="food-card">
      <div className="food-image-container">
        <img src={imageUrl} alt={productName} className="food-image" />
      </div>
      <div className="food-info">
        <div className="food-info-header">
          <span className="food-brand">{brand}</span>
          <h3 className="food-name" title={productName}>{productName}</h3>
        </div>
        
        <div className="nutrition-grid">
          <div className="nutrition-item calories">
            <span className="nutrition-label">Calories</span>
            <span className="nutrition-value">{calories} {calories !== 'N/A' && 'kcal'}</span>
          </div>
          <div className="nutrition-item protein">
            <span className="nutrition-label">Protein</span>
            <span className="nutrition-value">{protein} {protein !== 'N/A' && 'g'}</span>
          </div>
          <div className="nutrition-item carbs">
            <span className="nutrition-label">Carbs</span>
            <span className="nutrition-value">{carbs} {carbs !== 'N/A' && 'g'}</span>
          </div>
          <div className="nutrition-item fat">
            <span className="nutrition-label">Fat</span>
            <span className="nutrition-value">{fat} {fat !== 'N/A' && 'g'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
