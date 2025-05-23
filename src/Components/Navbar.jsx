import React, { use } from 'react';
import { Link } from 'react-router';
import logo from '../assets/logo1.jpg'
import { AuthContext } from './AuthProvider';
import Swal from 'sweetalert2';
import icon from '../assets/user.png'
const Navbar = () => {

  const {user,logOut}= use(AuthContext);
  const handleLogOut =()=>{
console.log('log out is done');
logOut().then(()=>{
Swal.fire({
  
  title: "Logged Out!",
  icon: "success"
});
}).catch((error)=>{
console.log(error);
});
  }


      const links =<>
      <Link className=' text-blue-800 link link-hover font-semibold' to = '/'><li>Home</li></Link>
    <Link className=' text-blue-800 link link-hover font-semibold' to = '/add'> <li>Add Task</li></Link>
    <Link className=' text-blue-800 link link-hover font-semibold' to = '/brows'> <li>Browse Tasks</li></Link>
    <Link className=' text-blue-800 link link-hover font-semibold' to = '/posts'> <li>My Posted Tasks</li></Link>
    </>
    return (
       <div className="navbar bg-base-100 shadow-sm  ">
        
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
    <div className='flex'>
               <img className='w-12 hidden md:inline rounded-full' src={logo} alt="" />
                <a className="btn btn-ghost text-xl text-cyan-700 font-bold">FlexTask</a>
   
             </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    <div className='flex gap-10'>{links}</div>
    </ul>
  </div>
 
  <div className="navbar-end gap-2">
    
     <div className="tooltip tooltip-left" data-tip={user?.displayName || 'Guest'}>
  {user ? (
    <img
      className="w-10 h-10 rounded-full"
      src={user.photoURL}
      alt="User"
    />
  ) : (
    <img
      className="w-10 h-10"
      src={icon}
      alt="Default Icon"
    />
  )}
</div>

    {user ? <button onClick={handleLogOut} className='btn btn-neutral btn-outline b sm:btn-sm md:btn-md lg:btn-md  font-bold '>LogOut</button> : <Link to='/login' className="btn btn-neutral btn-outline b sm:btn-sm md:btn-md lg:btn-md  font-bold">Login</Link>}
    
    <Link to='/signup' className="btn btn-neutral btn-outline b sm:btn-sm md:btn-md lg:btn-md  font-bold">SignUp</Link>
  </div>
</div>
    );
};

export default Navbar;