import React, { useContext } from 'react';
import logoImg from '../assets/logo.png'
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { toast } from 'react-toastify';
import userImg from '../assets/user.jpg'
import { HashLoader } from 'react-spinners';

const Navbar = () => {
    const { user, logOut, loading } = useContext(AuthContext)

    const handleLogout = () => {
        logOut()
            .then(() => {
                toast.success('Logged Out')
            })
            .catch(err => {
                toast(err.message)
            })
    }
    return (
        <div className='bg-white shadow-md'>
            <nav className='max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center mt-5 p-3 space-y-3 md:space-y-3'>
                <div className='flex items-center gap-3'>
                    <img src={logoImg} alt="" />
                    <h1 className='font-bold text-2xl'>The kido</h1>
                    {/* <h2>{user && user.email}</h2> */}
                </div>
                <div className='space-x-4 font-semibold'>
                    <NavLink to='/' style={({ isActive }) => ({ color: isActive && '#f379a7' })}>Home</NavLink>
                    <NavLink to='/profile' style={({ isActive }) => ({ color: isActive && '#f379a7' })}>My Profile</NavLink>
                    <NavLink to='/blog' style={({ isActive }) => ({ color: isActive && '#f379a7' })}>Blog</NavLink>
                    <NavLink to='/auth/register' style={({ isActive }) => ({ color: isActive && '#f379a7' })}>Register</NavLink>
                </div>
                <div className='flex gap-2 items-center'>
                    <div className="dropdown dropdown-hover">
                        <div tabIndex={0} role="button" className=" m-1">{
                            loading ? <HashLoader /> : <img className='w-[45px] h-[45px] rounded-full' src={`${user ? user.photoURL : userImg }`} alt="" />
                            }
                        </div>

                        <div tabIndex="-1" className="dropdown-content menu bg-[#95b3e0] rounded-box z-1 w-52 p-3 shadow-sm text-white">
                            <h2 className='text-center font-bold'>{user?.displayName}</h2>
                            <h2 className='text-center font-semibold mt-1.5'>{user?.email}</h2>
                        </div>
                    </div>
                    {user ? <Link><button onClick={handleLogout} className='bg-[#f379a7] px-5 py-2 rounded-[4px] text-white'>Logout</button></Link> : <Link to={'/auth/login'}><button className='bg-[#f379a7] px-5 py-2 rounded-[4px] text-white'>Login</button></Link>}
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
