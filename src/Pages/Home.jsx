import React, { use } from 'react';
//import img from '../assets/banner.jpg'
import { Link } from 'react-router';
import Slider from '../components/Slider';


const fetchData = fetch('/toys.json').then(res => res.json())


const Home = () => {
    const toys = use(fetchData)
    console.log(toys)
    return (
        <div className='bg-[#f3f3f3]'>
            <section className='max-w-[1200px] mx-auto mt-14'>
                <Slider />
            </section>
            <h1 className='text-center font-bold text-3xl mt-8'>Popular Toys</h1>
            <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 mt-14 gap-4 p-3.5 md:p-0'>
                {
                    toys.map(toy => <div className='bg-white rounded-[8px] shadow-lg p-3 space-y-3'>
                        <img className='rounded-[8px] h-[400px] w-full object-cover' src={toy.pictureURL} alt="" />
                        <h1 className='font-bold'>{toy.toyName}</h1>
                        <p className='font-medium'>Rating : {toy.rating}</p>
                        <p className='font-medium'>Price : $ {toy.price}</p>
                        <Link to={`/details/${toy.toyId}`}><button className='bg-[#f379a7] px-5 py-2 rounded-[4px]'>View More</button></Link>
                    </div>)
                }
            </div>
            <div className='max-w-[1200px] mx-auto mt-14'>
                <h1 className='text-center font-bold text-3xl'>Popular Brand</h1>
                <div className='grid grid-cols-2 md:grid-cols-5 gap-4 mt-8 p-2.5'>
                    <div className='bg-[#d9ebf1] rounded-2xl flex flex-col justify-center items-center p-8'>
                        <img className='rounded-full w-[140px] h-[140px]' src="https://i.pinimg.com/1200x/c0/56/47/c056477ec5d0689f8172f12b521d145d.jpg" alt="" />
                        <h1 className='font-bold text-xl mt-2'>Kids Zone (234)</h1>
                    </div>
                    <div className='bg-[#d9ebf1] rounded-2xl flex flex-col justify-center items-center p-8'>
                        <img className='rounded-full w-[140px] h-[140px]' src="https://i.pinimg.com/1200x/27/37/fd/2737fda87802624743c358a82cdf232c.jpg" alt="" />
                        <h1 className='font-bold text-xl mt-2'>Kids Party (210)</h1>
                    </div>
                    <div className='bg-[#d9ebf1] rounded-2xl flex flex-col justify-center items-center p-8'>
                        <img className='rounded-full w-[140px] h-[140px]' src="https://i.pinimg.com/1200x/22/61/14/226114c0117e7a3ef15e53fce9ddb04e.jpg" alt="" />
                        <h1 className='font-bold text-xl mt-2'>Kids Play (350)</h1>
                    </div>
                    <div className='bg-[#d9ebf1] rounded-2xl flex flex-col justify-center items-center p-8'>
                        <img className='rounded-full w-[140px] h-[140px]' src="https://i.pinimg.com/1200x/32/6b/53/326b53e997083e7ecc32e7bd76b98fa7.jpg" alt="" />
                        <h1 className='font-bold text-xl mt-2'>Game kids (134)</h1>
                    </div>
                    <div className='bg-[#d9ebf1] rounded-2xl flex flex-col justify-center items-center p-8'>
                        <img className='rounded-full w-[140px] h-[140px]' src="https://i.pinimg.com/736x/f0/16/c6/f016c66593005d11ec4defffe91f1d18.jpg" alt="" />
                        <h1 className='font-bold text-xl mt-2'>Kids Child (674)</h1>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;