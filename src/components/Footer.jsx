import React from 'react';
import logoImg from '../assets/logo.png'
import { Link } from 'react-router';
import { FaLinkedin, FaSquareXTwitter } from 'react-icons/fa6';
import { FaFacebookSquare } from 'react-icons/fa';
import paymentImg from '../assets/payment1.png'

const Footer = () => {
    return (
        <div className='bg-[#5a5a5a] mt-10 text-white'>
            <div className='max-w-[1200px] mx-auto flex flex-col md:flex-row space-y-4 p-5 justify-between'>
                <div className='flex items-center gap-2'>
                    <img src={logoImg} alt="" />
                    <h1 className='font-bold text-xl'>The kido</h1>
                </div>
                <div className='flex flex-col gap-3'>
                    <Link to={'/'}>Home</Link>
                    <Link to={'/profile'}>My Profile</Link>
                    <Link>Terms and Conditions</Link>
                    <Link>Privacy Policy</Link>
                </div>
                <div>
                    <h2 className='font-semibold'>Social Links</h2>
                    <div className='mt-2'>
                        <h1 className='flex items-center gap-1'><FaSquareXTwitter /> Twitter</h1>
                        <h1 className='flex items-center gap-1'><FaLinkedin /> Linkedin</h1>
                        <h1 className='flex items-center gap-1'><FaFacebookSquare /> FaceBook</h1>
                    </div>
                    <div className='mt-4'>
                        <h3 className='font-medium'>Pay with</h3>
                        <img className='w-[250px] mt-2' src={paymentImg} alt="" />
                    </div>
                </div>
            </div>
            <div className='bg-[#4d4d4d] mt-5'>
                <div>
                    <p className='text-center text-white pt-3 pb-6'>Copyright © 2025 - All right reserved The Kido</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;