import React, { use } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from './AuthProvider';


const AddTask = () => {
  const { user } = use(AuthContext);

  const handleAdd = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const taskData = Object.fromEntries(formData.entries());

    // Add user data manually to the task
    taskData.userEmail = user?.email;
    taskData.userName = user?.displayName;

    fetch('https://backend-gray-eight-74.vercel.app/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(taskData)
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        Swal.fire({
          title: 'Task Successfully added!',
          icon: 'success'
        });
        form.reset();
      })
      .catch(error => {
        console.error(error);
        Swal.fire({
          title: 'Failed to add task!',
          icon: 'error'
        });
      });
  };

  return (
    <div className="max-w-2xl mx-auto my-5 p-6 bg-green-50 shadow-xl rounded-2xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Task</h2>

      <form onSubmit={handleAdd} className="space-y-4">
        {/* Task Title */}
        <div>
          <label className="block text-sm font-medium text-blue-700">Task Title</label>
          <input
            name="title"
            type="text"
            required
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm"
            placeholder="Enter task title"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-blue-700">Category</label>
          <select
            name="category"
            required
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm"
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
          <label className="block text-sm font-medium text-blue-700">Description</label>
          <textarea
            name="description"
            required
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm"
            rows="4"
            placeholder="Describe the task"
          ></textarea>
        </div>

        {/* Deadline */}
        <div>
          <label className="block text-sm font-medium text-blue-700">Deadline</label>
          <input
            name="deadline"
            type="date"
            required
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm"
          />
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-medium text-blue-700">Budget ($)</label>
          <input
            name="budget"
            type="number"
            required
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm"
            placeholder="Enter budget"
          />
        </div>

        {/* User Email (Read Only) */}
        <div>
          <label className="block text-sm font-medium text-blue-700">User Email</label>
          <input
            name="userEmail"
            type="email"
            value={user?.email || ''}
            readOnly
            className="mt-1 w-full px-4 py-2 bg-gray-100 border rounded-lg shadow-sm"
          />
        </div>

        {/* User Name (Read Only) */}
        <div>
          <label className="block text-sm font-medium text-blue-700">User Name</label>
          <input
            name="userName"
            type="text"
            value={user?.displayName || ''}
            readOnly
            className="mt-1 w-full px-4 py-2 bg-gray-100 border rounded-lg shadow-sm"
          />
        </div>

        {/* Add Button */}
        <div className="text-center">
          <button
            type="submit"
            className="btn bg-blue-600 text-white hover:bg-green-500"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
