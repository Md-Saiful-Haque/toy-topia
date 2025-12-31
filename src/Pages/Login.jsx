import React, { useContext, useRef, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { toast } from 'react-toastify';
import { FaEye } from 'react-icons/fa6';
import { IoEyeOff } from 'react-icons/io5';

const Login = () => {
    const [show, setShow] = useState(false);
    const { logIn, signWithGoogle, setUser, setLoading } = useContext(AuthContext)
    const location = useLocation()
    const navigate = useNavigate()
    const emailRef = useRef()


    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value
        const password = e.target.password.value
        console.log(email, password)

        logIn(email, password)
            .then(result => {
                setUser(result.user)
                navigate(`${location.state ? location.state : '/'}`)
                setLoading(false)
            })
            .catch(error => {
                toast(error.message)
            })
    }

    const handleGoogleSignIn = () => {
        signWithGoogle()
            .then(res => {
                setUser(res.user)
                toast.success('SignIn Successfully')
                setLoading(false)
            })
            .catch(err => {
                toast(err.message)
            })
    }

    const handleClick = (e) => {
        e.preventDefault()
        const email = emailRef.current.value
        navigate('/auth/reset-password', { state: { email } });
    }

    return (
        <div className='flex justify-center items-center min-h-screen'>
            <title>Toys Project - Login</title>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h2 className='text-center font-semibold my-5 text-2xl'>Login your account</h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        {/* email */}
                        <label className="label font-semibold">Email</label>
                        <input type="email" ref={emailRef} name='email' className="input outline-none" placeholder="Email" />

                        {/* password */}
                        <div className='relative'>
                            <label className="label font-semibold">Password</label>
                            <input type={show ? "text" : "password"} name='password' className="input outline-none" placeholder="Password" />
                            <span
                                onClick={() => setShow(!show)}
                                className="absolute right-[25px] top-8 cursor-pointer z-50"
                            >
                                {show ? <FaEye size={15} /> : <IoEyeOff size={15} />}
                            </span>
                        </div>

                        <div><Link onClick={handleClick} className="link link-hover">Forgot password?</Link></div>

                        <button className="btn btn-neutral mt-4">Login</button>

                        <button onClick={handleGoogleSignIn} className='btn bg-[#95b3e0] mt-2 font-semibold'><FcGoogle /> Continue with Google</button>
                    </fieldset>
                    <p className='text-center my-5'>Dont't Have An Account ? <Link to={'/auth/register'} className='text-[#F75B5F]'>Register</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Login;