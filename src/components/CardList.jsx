import React from 'react'
import { products } from '../stores/data'
import { useNavigate } from 'react-router-dom'
export default function CardList() {
    const navigate = useNavigate();
    const handleClick = (id)=>{
        navigate(`/product/${id}`)
    }
    return (
        <div>
            <div className='w-full p-10 bg-gray-100 min-h-screen'>
                <div className='grid grid-cols-12 gap-6'>
                    {
                        products.slice(0, 5).map((product) => {
                            return (
                                <div
                                    key={product.id}
                                    onClick={()=> handleClick(product.id)}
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

                                        <p className='text-blue-600 font-semibold'>
                                            ${product.price}
                                        </p>

                                        <p className='text-sm text-gray-400'>
                                            Stock: {product.stock}
                                        </p>

                                        <button
                                            className='mt-2 bg-blue-600 text-white py-2 rounded-lg 
                                             hover:bg-blue-700 transition'

                                        >
                                           View Deatils
                                        </button>

                                    </div>

                                </div>
                            )
                        })
                    }

                </div>
            </div>
        </div>
    )
}
