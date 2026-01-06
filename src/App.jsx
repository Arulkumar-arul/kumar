import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from './components/register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Home from './components/Home';
import Forms from './components/Forms';
import Food from './components/Food';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
 
  return (
   <div>
     <>
       <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />
         <Route path='/dashboard' element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
      
        <Route path='/home' element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
     
      <Route path='/forms' element={
        <ProtectedRoute>
          <Forms />
        </ProtectedRoute>
      } />
       
       <Route path='/food' element={
        <ProtectedRoute>
          <Food />
        </ProtectedRoute>
      } />
     </Routes>
     </>
   </div>
  )
}

export default App