import React from 'react';
import { Link } from 'react-router';

const CardContainer = ({user}) => {
    const {_id} = user

    return (
<div className="bg-gradient-to-br from-green-300 to-cyan-100 rounded-2xl shadow-md p-4 md:p-6 hover:shadow-lg transition duration-300 mt-6 md:mt-10 mx-2 sm:mx-5 h-auto min-h-[320px] md:h-80 lg:min-h-[50vh]">
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
    <h2 className="text-xl sm:text-2xl font-semibold text-blue-800 break-words">{user.title}</h2>
    <span className="bg-blue-50 text-sm sm:text-base w-full sm:w-42 h-12 sm:h-16 text-center text-green-800 font-medium px-2 sm:px-3 py-1 rounded-full self-start sm:self-auto">
      <span className='font-bold text-black mr-2 sm:mx-3'>Category:</span> <br className="hidden sm:block" /> 
      {user.category}
    </span>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
    <p className="text-gray-700 text-sm sm:text-base">
      <strong>Deadline:</strong> {user.deadline}
    </p>
    <p className="text-gray-700 text-sm sm:text-base">
      <strong>Budget:</strong> ${user.budget}
    </p>
  </div>

  <p className="text-gray-600 text-xs sm:text-sm mb-6 line-clamp-3">
    {user.description}
  </p>

  <div className="text-right mt-4 sm:mt-0">
    <Link to={`/task/${_id}`}>
      <button className="bg-green-600 hover:bg-blue-500 text-white px-4 py-2 text-sm sm:px-5 sm:py-2 sm:text-base rounded-lg transition font-medium shadow-sm">
        See Details
      </button>
    </Link>
  </div>
</div>
    );
};

export default CardContainer;