import React from 'react';

const CardContainer = ({user}) => {

    return (
        <div>
  <div className="bg-green-50 border border-green-100 rounded-2xl shadow-md p-6 hover:shadow-lg transition duration-300 mt-4 mx-auto  lg:w-[700px] h-80 ">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-2xl font-semibold text-blue-800">{user.title}</h2>
    <span className="bg-cyan-200 text-green-800 text-xs font-medium px-3 py-1 rounded-full">
      <span className='font-bold text-blue-500 text-md mx-3'>Category:</span>  Web Development
    </span>
  </div>

  <p className="text-gray-700 mb-2">
    <strong>Deadline:</strong> June 15, 2025
  </p>
  <p className="text-gray-700 mb-2">
    <strong>Budget:</strong> $120
  </p>

  <p className="text-gray-600 text-sm mb-6">
    Designers are needed to create a logo and branding kit for a startup. The project requires a modern and minimalist aesthetic...
  </p>

  <div className="text-right">
    <button className="bg-green-600 btn hover:bg-blue-500 text-white px-5 py-2 rounded-lg transition font-medium shadow-sm">
      See Details
    </button>
  </div>
</div>
</div>
    );
};

export default CardContainer;