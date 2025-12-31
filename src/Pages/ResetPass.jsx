import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { toast } from 'react-toastify';
import { useLocation } from 'react-router';

const ResetPass = () => {
    const [email, setEmail] = useState('');
    const { forgetPassword } = useContext(AuthContext)
    const emailRef = useRef(null)
    const location = useLocation();

   useEffect(() => {
    if (location.state?.email) {
      emailRef.current.value = location.state.email;
    }
  }, [location.state]);


    const handleForgetPass = (e) => {
        e.preventDefault();
        const email = emailRef.current.value
        forgetPassword(email)
            .then(() => {
                toast.success("Check your email to reset password");
                window.location.href = 'https://mail.google.com/'
            })
            .catch((e) => {
                toast.error(e.message);
            });
    }
    return (
        <div>
            <div className='flex justify-center items-center min-h-screen'>
                <form onSubmit={handleForgetPass}>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                        <h1 className='mt-3 font-bold text-2xl'>Forget Password</h1>

                        <label className="label mt-4">Email</label>
                        <input type="email" name='email' ref={emailRef} className="input" placeholder="Email" />

                        <button type='submit' value={email} onChange={(e) => setEmail(e.target.value)} className="btn btn-neutral mt-4">Reset Password</button>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default ResetPass;