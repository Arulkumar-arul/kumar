import React, { useState } from 'react'
import axios from "axios";
import { useNavigate, Link } from 'react-router-dom';
import {jwtDecode} from "jwt-decode";
import { API } from '../api';

// http://localhost:3001/auth/login

function Login() {
  const[form, setForm] = useState({
    username: "",
    password: ""
  });
  const[error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  // LOGIN API CALL
  const handleLogin = async (e) => {
    e.preventDefault();
    try{
      const response = await axios.post(`${API}/auth/login`, form);
      localStorage.setItem("token", response.data.token);
      
      const decoded = jwtDecode(response.data.token);

      if(decoded.role === "admin"){
        navigate("/dashboard");
      }else if(decoded.role === "user"){
        navigate("/home");
      }
    }catch(err){
      setError(err.message || "Something went wrong");
    }
  }
  return (
   <div className='bg-[url(https://t4.ftcdn.net/jpg/02/92/20/37/360_F_292203735_CSsyqyS6A4Z9Czd4Msf7qZEhoxjpzZl1.jpg)]  bg-no-repeat bg-cover h-150'>
    <div className='p-6 max-w-sm mx-auto '>
      <h2 className='text-2xl font-bold mb-12 text-center bg-linear-to-r from-pink-500 to-violet-500 bg-clip-text text-5xl font-extrabold text-transparent'>Login Form</h2>

      <form onSubmit={handleLogin} className='space-y-4'>
      <div className=' mb-12 text-center'>
        <div  className='flex gap-5 mb-6 text-white'>
         <label className='text-xl font-semibold ' >Username</label>
        <input name='username' onChange={handleChange} className='border p-2 w-full rounded-md' type="text" placeholder='enter Username' />
       
      </div>
       <div  className='flex gap-5  text-white'>
         <label className='text-xl font-semibold' >Password</label>
        <input name='password' onChange={handleChange} className='border p-2 w-full rounded-md' type="password" placeholder='Enter Password' />
        {error && <p>{error}</p>}
       </div>
      </div>
        <button type='sumbit' className='bg-teal-300 text-white w-full p-2 rounded-md hover:bg-fuchsia-400 cursor-pointer'>Login</button>
      </form>
      <div className='mt-4'>
        <h2 className='text-md font-semibold'>Don't have an account ? <Link className='text-blue-700 font-bold' to="/register">Register</Link></h2>
      </div>
    </div>
    </div>
  )
}

export default Login