import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';

const TaskDetails = () => {
    const data = useLoaderData();
    const {id} =useParams();
    const [news,setNews] =useState({});
console.log(news);
    useEffect(()=>{
const newsDetails =data.find((singleNews)=>singleNews._id == id)
setNews(newsDetails)
    },[data,id])

    return (
        <div>
          
            <div className="bg-blue-50 min-h-screen py-10 px-4 sm:px-8">
  <div className="max-w-6xl h-full mx-auto gap-8">

    <div className="bg-white shadow-lg rounded-2xl p-6 border-y-10 border-2 border-blue-500 transition-transform hover:scale-105">
    
      <h2 className="text-2xl font-semibold text-blue-700 mb-2">{news.title}</h2>
      <p className="text-lg text-blue-900 font-medium mb-1"><span className='font-bold'>Category:</span> {news.category}</p>
      <p className="text-gray-700 mb-4">
       {news.description}.
      </p>

      <div className="text-sm text-gray-600 space-y-1 mb-4">
        <p><span className="font-semibold">Deadline:</span> {news.deadline}</p>
        <p><span className="font-semibold">Budget:</span> ${news.budget}</p>
        <p><span className="font-semibold">Posted by:</span> {news.userName} </p>
        <p><span className="font-semibold">Email:</span> {news.userEmail} </p>
      </div>

      <div className="bg-blue-50  p-3 rounded-md ">
        <p className='font-bold text-lg'>Details:</p>
        <p>
       {news.details}
        </p>
      </div>
    </div>

    {/* Duplicate and update this card for each task */}

  </div>
</div>

        </div>
    );
};

export default TaskDetails;