import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {

      const links =<>
      <Link className=' text-blue-800' to = '/'><li>Home</li></Link>
    <Link className=' text-blue-800' to = '/pro'> <li>Add Task</li></Link>
    <Link className=' text-blue-800' to = '/faq'> <li>Browse Tasks</li></Link>
    <Link className=' text-blue-800' to = '/faq'> <li>My Posted Tasks</li></Link>
    </>
    return (
       <div className="navbar bg-base-100 shadow-sm ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
 {links}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">FlexTask</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    <div className='flex gap-10'>{links}</div>
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn btn-neutral btn-outline b sm:btn-sm md:btn-md lg:btn-md  font-bold">Login</a>
  </div>
</div>
    );
};

export default Navbar;