import React, { useContext, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Context/AuthContext';
import { toast } from 'react-toastify';
import { FaEye } from 'react-icons/fa6';
import { IoEyeOff } from 'react-icons/io5';
import { FcGoogle } from 'react-icons/fc';

const Register = () => {
    const [show, setShow] = useState(false);
    const { createUserWithEmailPass, setUser, updateUser, signWithGoogle, setLoading } = useContext(AuthContext)

    const handleRegister = (e) => {
        e.preventDefault();
        const displayName = e.target.name.value
        const photoURL = e.target.photo.value
        const email = e.target.email.value
        const password = e.target.password.value
        console.log(displayName, photoURL, email, password)

        const validatePass = /(?=.*[a-z])(?=.*[A-Z]).{6,}/

        if (!validatePass.test(password)) {
            toast.error('Password must have uppercase, lowercase and min 6 chars')
            return
        }

        createUserWithEmailPass(email, password)
            .then(result => {
                updateUser({ displayName, photoURL })
                    .then(() => {
                        setUser({ ...result.user, displayName, photoURL })
                        toast.success('Register Successfully')
                        setLoading(false)
                    })
                    .catch(err => {
                        toast(err.message)
                    })
            })
            .catch(error => {
                toast(error.message)
            })
    }

    const handleGoogleSignIn = () => {
        signWithGoogle()
            .then(res => {
                setUser(res.user)
                toast.success('Register Successfully')
                setLoading(false)
            })
            .catch(err => {
                toast(err.message)
            })
    }
    return (
        <div className='flex justify-center items-center min-h-screen'>
            <title>Toys Project - Register</title>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h2 className='text-center font-semibold my-5 text-2xl'>Register your account</h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        {/* name */}
                        <label className="label font-semibold">Name</label>
                        <input type="name" name='name' className="input bg-base-200 outline-none" placeholder="Name" required />

                        {/* photo URL */}
                        <label className="label font-semibold ">Photo URL</label>
                        <input type="text" name='photo' className="input bg-base-200 outline-none" placeholder="Photo URL" required />

                        {/* email */}
                        <label className="label font-semibold ">Email</label>
                        <input type="email" name='email' className="input bg-base-200 outline-none" placeholder="Email" required />

                        {/* password */}
                        <div className='relative'>
                            <label className="label font-semibold">Password</label>
                            <input type={show ? "text" : "password"} name='password' className="input bg-base-200 outline-none" placeholder="Password" required />
                            <span
                                onClick={() => setShow(!show)}
                                className="absolute right-[25px] top-[32px] cursor-pointer z-50"
                            >
                                {show ? <FaEye size={15} /> : <IoEyeOff size={15} />}
                            </span>
                        </div>
                        <button type='submit' className="btn btn-neutral mt-4">Register</button>

                        <button onClick={handleGoogleSignIn} className='btn bg-[#95b3e0] mt-2 font-semibold'><FcGoogle /> Continue with Google</button>
                    </fieldset>
                    <p className='text-center my-5'>Already Have An Account ? <Link to={'/auth/login'} className='text-[#F75B5F]'>Login</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Register;