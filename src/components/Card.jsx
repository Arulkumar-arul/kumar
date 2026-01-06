import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


function Card() {

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    }


    return (
        <div>
            <h1>Card Products</h1>
            <button onClick={handleLogout} className='border border-red-500 mt-3 ml-3 px-2 p-2 rounded-lg cursor-pointer'>Logout</button>
            <div className='w-300  bg-gray-100 rounded-lg shadow-md p-6'>
              </div>
        </div>
    )
}

export default Card;