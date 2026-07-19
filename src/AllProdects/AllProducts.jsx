import React from 'react';
import Card from '../Card/Card';
import { useState } from 'react';

export default function AllProducts() {
  const [products , setproducts ]= useState( [
    { name: 'iPhone 16 Pro Max', id: 2, onSale: true, category: 'Mob', count: 8 },
    { name: 'Samsung Galaxy S25 Ultra', id: 3, onSale: false, category: 'Mob', count: 3 },
    { name: 'Google Pixel 10 Pro', id: 4, onSale: true, category: 'Mob', count: 12 },
    { name: 'Xiaomi 15 Pro', id: 5, onSale: true, category: 'Mob', count: 6 },
    { name: 'Nothing Phone (3)', id: 6, onSale: false, category: 'Mob', count: 0 },
  ]);

  function deleteProduct(id){
     console.log( 'delete-products')
     let newArr = products.filter((prod) => {
      return prod.id != id 
     })
     setproducts(newArr)
  }
  function updateProduct(index , num) {
      let newProduct = structuredClone(products)
      newProduct[index].count += num
      setproducts(newProduct)
  }

  return (
    <div className='flex flex-wrap flex-row gap-5 justify-center mt-20  '>
      {products.map((product,index) => (  
        <Card prod={product}  handDelete = {deleteProduct} index={index} handUpdate={updateProduct}/>
      ))}
    </div>
  );
}