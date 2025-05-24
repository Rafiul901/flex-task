import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthProvider';
import Loader from './Loader';
import Swal from 'sweetalert2';

const MyPostedTasks = () => {
 
const handleDelete =({_id})=>{
  console.log(_id);

  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {

fetch(`http://localhost:3000/tasks/${_id}`,{
  method: 'DELETE'
})
.then(res => res.json())
.then(data =>{
  console.log(data);
})



    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});

}


  const { user, loading } = useContext(AuthContext);
  const [myTasks, setMyTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/tasks?email=${user.email}`)
        .then(res => res.json())
        .then(data => {
          setMyTasks(data);
          setLoadingTasks(false);
        });
    }
  }, [user]);

  if (loading || loadingTasks) return <Loader />;

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-md overflow-hidden p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-cyan-800">My Posted Tasks</h2>
          </div>

          {myTasks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-cyan-600 text-lg">You haven't posted any tasks yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-cyan-700 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider">Title</th>
                    <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider">Deadline</th>
                    <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider">Budget</th>
                    <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-blue-100">
                  {myTasks.map(task => (
                    <tr key={task._id} className="hover:bg-blue-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-blue-900 font-medium">{task.title}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-blue-800">{task.deadline}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-blue-800 font-semibold">${task.budget}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button className="px-3 btn py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">
                            Update
                          </button>
                          <button onClick={()=> handleDelete(task)} className="px-3 btn  py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm">
                            Delete
                          </button>
                          <button className="px-3 btn py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors text-sm">
                            Bids
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyPostedTasks;