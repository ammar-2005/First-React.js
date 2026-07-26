import React from 'react';
import Card from '../Card/Card';
import { useState } from 'react';

export default function AllProducts() {
  const [products, setProducts] = useState([
    { name: 'iPhone 16 Pro Max', id: 2, onSale: true, category: 'Mob', count: 8 },
    { name: 'Samsung Galaxy S25 Ultra', id: 3, onSale: false, category: 'Mob', count: 3 },
    { name: 'Google Pixel 10 Pro', id: 4, onSale: true, category: 'Mob', count: 12 },
    { name: 'Xiaomi 15 Pro', id: 5, onSale: true, category: 'Mob', count: 6 },
    { name: 'Nothing Phone (3)', id: 6, onSale: false, category: 'Mob', count: 0 },
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  function deleteProduct(id) {
    const newArr = products.filter((prod) => prod.id !== id);
    setProducts(newArr);
  }

  function updateProduct(index, num) {
    const newProduct = structuredClone(products);
    newProduct[index].count += num;
    setProducts(newProduct);
  }

  const filteredProducts = products.filter((product) => {
    const term = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  });

  return (
    <div className='flex flex-col items-center mt-20 px-4'>
    

      {filteredProducts.length === 0 ? (
        <p className='text-gray-600'>No products found</p>
      ) : (
        <div className='flex flex-wrap flex-row gap-5 justify-center'>
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              prod={product}
              handDelete={deleteProduct}
              index={index}
              handUpdate={updateProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}