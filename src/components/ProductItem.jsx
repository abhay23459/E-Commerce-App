import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import { Link} from 'react-router-dom';

const ProductItem = ({id,image,name,price}) => {

    const { currency } = useContext(ShopContext);
  return (
    <Link className='text-gray-700 cursor-pointer group block' to={`/product/${id}`}>
      <div className='overflow-hidden rounded-lg bg-white'>
        <img
          className='w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-300 transform group-hover:scale-105'
          src={image && image.length ? image[0] : ""}
          alt={name}
        />

      </div>
        <p className='pt-3 pb-1 text-sm line-clamp-2'>{name}</p>
        <p className='text-sm font-medium'>{currency}{price}</p>
      
    </Link>
  )
}

export default ProductItem
