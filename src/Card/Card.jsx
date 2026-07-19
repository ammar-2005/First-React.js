import React from 'react';

export default function Card({ prod ,handDelete ,index , handUpdate}) {
  console.log(prod);
  let { name, category, count , id ,onSale } = prod;

  

  return (
    <div className='w-1/1 mt-44 '>

      <div className="bg-gray-200 p-10 shadow-2xl border border-gray-900 rounded-lg my-5 relative">

        {onSale && (
          <div className="bg-green-300 p-2 absolute top-0 right-0 rounded">
            On Sale
          </div>
        )}

        <h2 className="text-2xl ">Product Name: {name}</h2>
        <h3 className="text-lg font-semibold">Category: {category}</h3>
        <p className="text-lg">Count: {count}</p>
        <p className='text-lg'> ID : {id}</p>

        <button onClick={() => {handDelete(id)} } className='bg-red-600 p-5 rounded-md  w-full py-2 my-2 text-white ' > Delete</button>

        <div className="flex gap-5">

        <button onClick={ () => {handUpdate(index , 1)}}  className='bg-green-500 p-5 rounded-md  w-full py-2 my-2 text-white '> + </button>
        <button onClick={ () => {handUpdate(index , -1)}}  className='bg-orange-500 p-5 rounded-md  w-full py-2 my-2 text-white '> - </button>
        </div> 
       


      </div>
    </div>
  );
}