import React from 'react';

const CardContainer = ({user}) => {

    return (
        <div>
  <div className="bg-gradient-to-br from-green-200 to-cyan-50 rounded-2xl shadow-md p-6 hover:shadow-lg transition duration-300 mt-10 mx-5 lg:dvh gap-10  ">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-2xl font-semibold text-blue-800">{user.title}</h2>
    <span className="bg-blue-50 text-[16px] w-48 h-16 text-center text-green-800 text-xs font-medium px-3 py-1 rounded-full">
      <span className='font-bold text-black  mx-3'>Category:</span> <br /> {user.category}
    </span>
  </div>

  <p className="text-gray-700 mb-2">
    <strong>Deadline:</strong> {user.deadline}
  </p>
  <p className="text-gray-700 mb-2">
    <strong>Budget:</strong> ${user.budget}
  </p>

  <p className="text-gray-600 text-sm mb-6">
  {user.description}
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