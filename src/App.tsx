import React from 'react';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';  // ✅ import toaster
import Addproduct from './Pages/Addproduct';
import Allproducts from './Pages/Allproducts';
import Login from './Pages/Login';
import Home from './Pages/Home';
import ViewOrders from './Pages/ViewOrders';

const App = () => {
  return (
    <BrowserRouter>
      {/* ✅ Global toaster for all pages */}
      <Toaster position="top-center" reverseOrder={false} />

      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/home' element={<Home />} />
        <Route path='/add-product' element={<Addproduct />} />
        <Route path='/' element={<Allproducts />} />
        <Route path='/view-orders' element={<ViewOrders />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
