import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const Update = () => {
    const userTask = useLoaderData();
    const { _id } = userTask;
    const navigate = useNavigate();

    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const taskData = Object.fromEntries(formData.entries());

        fetch(`https://backend-gray-eight-74.vercel.app/tasks/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(taskData)
        })
        .then(res => {
            if (!res.ok) {
                throw new Error('Network response was not ok');
            }
            return res.json();
        })
        .then(data => {
            Swal.fire({
                title: 'Success!',
                text: 'Your task was updated successfully.',
                icon: 'success',
                confirmButtonText: 'OK'
            }).then(() => {
                navigate('/posts'); // Navigate after successful update
            });
        })
        .catch(error => {
            console.error('Error updating task:', error);
            Swal.fire({
                title: 'Error!',
                text: 'Failed to update task',
                icon: 'error',
                confirmButtonText: 'OK'
            });
        });
    }

    return (
        <div className="max-w-2xl mx-auto my-5 p-6 bg-green-50 shadow-xl rounded-2xl mt-10">
            <h2 className="text-2xl font-bold mb-6 text-center">Update Task</h2>

            <form onSubmit={handleUpdate} className="space-y-4">
                {/* Task Title */}
                <div>
                    <label className="block text-sm font-medium text-blue-700">Task Title</label>
                    <input
                        name="title"
                        type="text"
                        required
                        defaultValue={userTask.title}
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
                        defaultValue={userTask.category}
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
                        defaultValue={userTask.description}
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
                        defaultValue={userTask.deadline}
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
                        defaultValue={userTask.budget}
                        className="mt-1 w-full px-4 py-2 border rounded-lg shadow-sm"
                        placeholder="Enter budget"
                    />
                </div>

                {/* Update Button */}
                <div className="text-center">
                    <button
                        type="submit"
                        className="btn bg-blue-600 text-white hover:bg-green-500"
                    >
                        Update Task
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Update;