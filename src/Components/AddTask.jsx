import React from 'react';

const AddTask = () => {
    return (
         <div className="max-w-2xl mx-auto my-5 p-6 bg-cyan-50 shadow-xl rounded-2xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Task</h2>
      
      <form className="space-y-4">
        {/* Task Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Task Title</label>
          <input
            type="text"
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Enter task title"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <select
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
          >
            <option>Web Development</option>
            <option>Design</option>
            <option>Writing</option>
            <option>Marketing</option>
            <option>SEO</option>
            <option>Data Analyst</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            rows="4"
            placeholder="Describe the task"
          ></textarea>
        </div>

        {/* Deadline */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Deadline</label>
          <input
            type="date"
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Budget</label>
          <input
            type="number"
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Enter your budget"
          />
        </div>

        {/* User Email (Read Only) */}
        <div>
          <label className="block text-sm font-medium text-gray-700">User Email</label>
          <input
            type="email"
            value="user@example.com"
            readOnly
            className="mt-1 w-full px-4 py-2 bg-gray-100 border rounded-lg shadow-sm"
          />
        </div>

        {/* User Name (Read Only) */}
        <div>
          <label className="block text-sm font-medium text-gray-700">User Name</label>
          <input
            type="text"
            value="John Doe"
            readOnly
            className="mt-1 w-full px-4 py-2 bg-gray-100 border rounded-lg shadow-sm"
          />
        </div>

        {/* Add Button */}
        <div className="text-center">
          <button
            type="submit"
            className="btn bg-blue-600 text-white hover:bg-blue-700"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
    );
};

export default AddTask;