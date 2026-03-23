import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { products } from '../stores/data';
export default function CardDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id))
  return (
    <div>
     
      <div className='w-full p-10 bg-gray-100 min-h-screen'>
        <div className='p-10'>
          <button onClick={()=> navigate(-1)}>Back</button>
        </div>
        <div className='grid grid-cols-12 gap-6'>
          <div
            key={product.id}

            className='col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 
                                    bg-white rounded-2xl shadow-md overflow-hidden 
                                    hover:shadow-xl transition duration-300'
          >
            {/* Image */}
            <div className='h-[250px] w-full overflow-hidden'>
              <img
                src={product.image}
                alt={product.name}
                className='w-full h-full object-cover hover:scale-110 transition duration-300'
              />
            </div>

            {/* Content */}
            <div className='p-4 flex flex-col gap-2'>

              <h2 className='text-lg font-bold'>
                {product.name}
              </h2>

              <p className='text-gray-500'>
                {product.description}
              </p>

              <p className='text-blue-600 font-semibold'>
                ${product.price}
              </p>
              <p className='text-blue-600 font-semibold'>
                ${product.qty}
              </p>

              <p className='text-sm text-gray-400'>
                Stock: {product.stock}
              </p>

              <button
                className='mt-2 bg-blue-600 text-white py-2 rounded-lg 
                                             hover:bg-blue-700 transition'

              >
               
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

