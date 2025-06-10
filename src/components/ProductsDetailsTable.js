import React from 'react';

function formatPrice(price) {
      const numericPrice = typeof price === "string" ? parseFloat(price) : price;
    const formattedPrice = numericPrice.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
    const integerPart = formattedPrice.split(".")[0];
    return integerPart;
  }  

const ProductsDetailsTable = ({ productsData }) => {
    return (
      <div className="ac-container">
        <table className="table">
          <thead>
            <tr className="headerRow">
              <th className="headerCell headerCell1">Plans</th>
              <th className="headerCell">Starting Price(₹)</th>
              <th className="headerCell">Treatment Validity</th>
              <th className="headerCell">Best For</th>
            </tr>
          </thead>
          <tbody>
            {productsData.map((product, index) => (
              <tr key={index}>
                <td className="cell cell1">{product.name}</td>
                <td className="cell cell2">{formatPrice(product.current_price)}</td>
                <td className="cell cell3">
                  {product.treatment_duration} {product.product_category_id === 2 ? '(avg.)' : ''}
                </td>
                <td className="cell cell4" dangerouslySetInnerHTML={{ __html: product.best_for }} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  
 


export default ProductsDetailsTable;