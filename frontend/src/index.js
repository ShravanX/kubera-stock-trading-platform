import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css';
import HomePage from './landing_Page/Home/HomePage';
import Signup from './landing_Page/Signup/Signup';
import AboutPage from './landing_Page/About/AboutPage';
import ProductPage from './landing_Page/Product/ProductPage';
import SupportPage from './landing_Page/Support/SupportPage';
import PricingPage from './landing_Page/Pricing/PricingPage';
import Navbar from './landing_Page/Navbar';
import Footer from './landing_Page/Footer';
import NotFound from './landing_Page/NotFound';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='/Signup' element={<Signup/>} />
      <Route path='/About' element={<AboutPage/>} />
      <Route path='/Product' element={<ProductPage/>} />
      <Route path='/Pricing' element={<PricingPage/>} />
      <Route path='/Support' element={<SupportPage/>} />
      <Route path='*' element={<NotFound/>} />
    </Routes>
    <Footer />
  </BrowserRouter>
);

