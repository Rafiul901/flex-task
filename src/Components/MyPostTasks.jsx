import React from 'react';

const MyPostTasks = () => {
    return (
<div className="min-h-screen bg-gray-50 p-4 sm:p-6">
  <div className="max-w-6xl mx-auto">
    <h1 className="text-2xl sm:text-3xl font-bold text-cyan-800 mb-6 sm:mb-8">My Posted Tasks</h1>
    
    <div className="bg-white rounded-lg shadow-md overflow-hidden overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-cyan-600 text-white">
          <tr>
            <th className="px-4 py-3 sm:px-6 sm:py-3 text-left text-xs font-medium uppercase tracking-wider">Task Title</th>
            <th className="px-4 py-3 sm:px-6 sm:py-3 text-left text-xs font-medium uppercase tracking-wider">Category</th>
            <th className="px-4 py-3 sm:px-6 sm:py-3 text-left text-xs font-medium uppercase tracking-wider">Budget</th>
            <th className="px-4 py-3 sm:px-6 sm:py-3 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          <tr className="hover:bg-cyan-50 transition-colors">
            <td className="px-4 py-4 sm:px-6 whitespace-nowrap">
              <div className="text-sm font-medium text-gray-900">Content Writing</div>
            </td>
            <td className="px-4 py-4 sm:px-6 whitespace-nowrap">
              <div className="text-sm text-gray-600">Writing</div>
            </td>
            <td className="px-4 py-4 sm:px-6 whitespace-nowrap">
              <div className="text-sm text-gray-600">$100</div>
            </td>
            <td className="px-4 py-4 sm:px-6 whitespace-nowrap text-sm font-medium">
              <div className="flex flex-wrap gap-2 sm:gap-4">
                <button className="btn text-cyan-600 hover:text-cyan-800">Update</button>
                <button className="btn text-red-600 hover:text-red-800">Delete</button>
                <button className="btn text-purple-600 hover:text-purple-800">Bids</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
    );
};

export default MyPostTasks;