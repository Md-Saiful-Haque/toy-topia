import React from 'react';
import bannerImg from '../assets/bannerI.png'

const Bannar = () => {
    return (
        <div className='bg-[#ffb7c4] mt-10'>
            <div className='max-w-[1000px] mx-auto flex flex-col md:flex-row justify-between items-center'>
                <div className='md:w-1/2'>
                    <img className='h-[300px] md:h-[400px] w-[350px] object-cover p-4 rounded-[8px]' src={bannerImg} alt="" />
                </div>
                <div className='md:w-1/2'>
                    <h1 className='font-bold text-center text-2xl md:font-extrabold md:text-6xl'>Best Toys Store & Online Shop</h1>
                </div>
            </div>
        </div>
    );
};

export default Bannar;