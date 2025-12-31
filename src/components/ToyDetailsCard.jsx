import React from 'react';
import { FaAngleDoubleRight } from 'react-icons/fa';
import { Link } from 'react-router';
import { toast } from 'react-toastify';

const ToyDetailsCard = ({ toys }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        toast('Subnitted Successfully')
    }
    //console.log(toys)
    return (
        <div>
            <div className='bg-white rounded-[8px] flex flex-col shadow-lg p-3 space-y-3 '>
                <h1 className='font-bold text-2xl'>{toys.toyName}</h1>
                <img className='rounded-[8px] h-[800px] object-cover' src={toys.pictureURL} alt="" />
                <p className='font-medium'>Rating : {toys.rating}</p>
                <p className='font-medium'>Price : $ {toys.price}</p>
                <h3 className='font-medium'>Seller Name : {toys.sellerName}</h3>
                <p className='font-medium'> Seller Email : <Link className='font-normal text-blue-400 underline'>{toys.sellerEmail} </Link></p>
                <p className='font-medium'>Description : <span className='font-light'>{toys.description}</span></p>
                <p className='font-medium'>subCategory : {toys.subCategory}</p>
                <div className='mt-3'>
                    <button className='btn bg-[#f379a7] text-gray-300'>Add to Cart</button>
                </div>
            </div>
            <div className='flex justify-center mt-10'>
                <form onSubmit={handleSubmit}>
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <label className="label">Name</label>
                    <input type="Name" className="input" placeholder="Name" required />

                    <label className="label">Email</label>
                    <input type="email" className="input" placeholder="Email" required/>

                    <button type='submit' className="btn bg-[#c0dfe8] mt-4">Try Now <FaAngleDoubleRight /></button>
                </fieldset>
                </form>
            </div>
        </div>
    );
};

export default ToyDetailsCard;