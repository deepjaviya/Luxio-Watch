import React, { useState } from 'react';
import { RouterProvider, createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';

import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import BlogDetail from './components/BlogDetail.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import MensProduct from './pages/MensProduct.jsx';
import WomensProduct from './pages/WomensProduct.jsx';
import Cart from './pages/Cart.jsx';
import CheckOut from './pages/CheckOut.jsx';
import Order from './pages/Order.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';

export default function RootWrapper() {
  const [order, setOrder] = useState(null);

 const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route path='' element={<Home />} />
      <Route path='/About' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/blog' element={<Blog />} />
      <Route path="/blogdetail/:id" element={<BlogDetail />} />
       <Route path="/product/:category/:id" element={<ProductDetail />} />
      <Route path="/mensproduct" element={<MensProduct />} />
      <Route path="/womensproduct" element={<WomensProduct />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<CheckOut setOrder={setOrder} />} />
      <Route path="/order-confirmation" element={<Order order={order}/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>
  )
)

  return <RouterProvider router={router} />;
}
