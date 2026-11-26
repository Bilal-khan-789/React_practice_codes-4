import { useState } from 'react'
import {BrowserRouter, Routes, Route, Link, useParams} from "react-router-dom"
import About from './About'
import Contact from './Contact'
import Services from './Services'
import Home from './Home'
import User from './User'
import PageNotFound from './PageNotFound'
import UseNavigate_Ex from './UseNavigate_Ex'
import Products from './Products'
import Phone from './Phone'
import Laptop from './Laptop'



function App() {
  
  return (
       <BrowserRouter>
         <h1>React Router Example</h1>

         {/* <a href='/home'>Home</a> |  // first with anchor tag for show the links
         <a href='/about'>About</a> |
         <a href='/contact'>Contact</a> |
         <a href='/services'>Services</a> | */}

         <nav>
           <Link to="/home">Home</Link> |
           <Link to="/about">About</Link> |
           <Link to="/contact">Contact</Link> |
           <Link to="/services">Services</Link> |
           <Link to="/user/10">User</Link> |
           <Link to="/go To about">Go To about</Link> |
           <Link to="/products">Products</Link> |
         </nav>


          

          <Routes>
            <Route path="/home" element={<Home />}></Route>
            <Route path="/about" element={<About />}></Route>
            <Route path="/services" element={<Services />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
            <Route path="/user/:id" element={<User />}></Route>
            
            <Route path="/products" element={<Products />}>
                <Route path='phone' element={<Phone />}/>
                <Route path='laptop' element={<Laptop />}/>
            </Route>

            <Route path="/go To about" element={<UseNavigate_Ex />}></Route>
            <Route path="*" element={<PageNotFound />}></Route>
          </Routes>
        </BrowserRouter>
  )
}

export default App
