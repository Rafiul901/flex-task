import React from 'react';
import Navbar from './Navbar';
import { Outlet, useLoaderData } from 'react-router';
import Banner from './Banner';
import Footer from './Footer';
import Extra from './Extra';
import HomeCard from './HomeCard';
import { Typewriter } from 'react-simple-typewriter';
const Home = () => {
    const usersData = useLoaderData();
    console.log(usersData);
    return (
        <div>
           <Navbar></Navbar>
           <Banner></Banner>
        <div> 
            <h1 className='text-center mt-10 mb-5 text-4xl font-bold'>Featured Tasks</h1>
            <p className='text-center text-lg'>
              <Typewriter
                words={[
                  'Discover the most urgent and in-demand tasks handpicked from our community. These featured tasks are approaching their deadlines fast — making them great opportunities for freelancers ready to dive in and deliver high-quality work quickly. Don\'t miss your chance to grab one before it\'s gone!'
                ]}
                loop={1} 
                cursor
                typeSpeed={30} 
               
              />
            </p>
            <div className='grid lg:grid-cols-3 my-10'> 
              {usersData.map(task => <HomeCard key={task._id} task={task}></HomeCard>)}
            </div>
          </div>
           <Outlet></Outlet>
           <Extra></Extra>
           <Footer></Footer>
        </div>
    );
};

export default Home;