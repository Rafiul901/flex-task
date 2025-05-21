import React from 'react';
import Swal from 'sweetalert2';

const AddTask = () => {
    const handleAdd =(e)=>{
        e.preventDefault();
        const form =e.target;
        const formData = new FormData(form);
        const userData =Object.fromEntries(formData.entries());
        console.log(userData);

        fetch('http://localhost:3000/users',{
          method: 'POST',
          headers:{
            'content-type':'application/json'
          },
          body: JSON.stringify(userData)  
        })
        .then(res => res.json())
        .then(data =>{
            console.log(data);
        })

      
Swal.fire({
  title: "Task Successfully added!",
  icon: "success",
  draggable: true
});
    }
    return (
         <div className="max-w-2xl mx-auto my-5 p-6 bg-green-50 shadow-xl rounded-2xl mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Task</h2>
      
      <form onSubmit={handleAdd} className="space-y-4">
        {/* Task Title */}
        <div>
          <label className="block text-sm font-medium  text-blue-700">Task Title</label>
          <input  name="title"
            type="text"
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Enter task title"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium  text-blue-700">Category</label>
          <select  name="category"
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
          <label className="block text-sm font-medium  text-blue-700">Description</label>
          <textarea name="description"
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            rows="4"
            placeholder="Describe the task"
          ></textarea>
        </div>

        {/* Deadline */}
        <div>
          <label className="block text-sm font-medium  text-blue-700">Deadline</label>
          <input  name="deadline"
            type="date"
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-medium text-blue-700">Budget</label>
          <input  name="email"
            type="text"
            className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="Enter your budget"
          />
        </div>

        {/* User Email (Read Only) */}
        <div>
          <label className="block text-sm font-medium  text-blue-700">User Email</label>
          <input  name="name"
            type="email"
            
            readOnly
            className="mt-1 w-full px-4 py-2 bg-gray-100 border rounded-lg shadow-sm"
          />
        </div>

        {/* User Name (Read Only) */}
        <div>
          <label className="block text-sm font-medium  text-blue-700">User Name</label>
          <input
            type="text"
          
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