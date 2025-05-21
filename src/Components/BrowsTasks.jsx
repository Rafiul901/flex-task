import React from 'react';
import { useLoaderData } from 'react-router';
import CardContainer from './CardContainer';

const BrowsTasks = () => {
const useLoad = useLoaderData();
console.log(useLoad);


    return (
<div className='grid lg:grid-cols-2'>
  {
    useLoad.map(user => <CardContainer key={user._id} user ={user}></CardContainer>)
  }
</div>


    );
};

export default BrowsTasks;