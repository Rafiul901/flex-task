import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router';
import Banner from './Banner';
import Footer from './Footer';
import Extra from './Extra';
const Home = () => {
    return (
        <div>
           <Navbar></Navbar>
           <Banner></Banner>
           <Outlet></Outlet>
           <Extra></Extra>
           <Footer></Footer>
        </div>
    );
};

export default Home;