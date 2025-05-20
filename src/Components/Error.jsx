import React from 'react';      
import error from '../assets/error.jpg'
const Error = () => {
  return (
    <>
      <div className="flex justify-center items-center">
        <img
          src={error}
          alt="Error 404"
          className="w-[800px]"
        />
      </div>
      <div className="flex flex-col items-center justify-center text-center mt-5">
        
        <h2 className="text-2xl text-gray-700 mt-4">Page Not Found</h2>
        <p className="text-gray-500 mt-2">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <a
          href="/"
          className="mt-6 px-6 py-2 text-white font-bold bg-black hover:bg-green-600 rounded-lg"
        >
          Go to Homepage
        </a>
      </div>
    </>
  );
};




export default Error;