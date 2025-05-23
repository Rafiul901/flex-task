import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import Swal from 'sweetalert2';
import { useLocation, useNavigate } from 'react-router';

const SignUp = () => {
    const {createUser,setUser} =use(AuthContext);
const location = useLocation();
    console.log(location  );
    const navigate = useNavigate();

    const handleSignUp =(e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log({name,photo,email,password});
        createUser(email,password)
.then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user);
    setUser(user);
    navigate(`${location.state ? location.state : '/'}`);

    Swal.fire({
  title: "Signed Up Successfully!",
  
  icon: "success"
});
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorCode,errorMessage)
  });

    }
    return (
        <div className='min-h-screen'>
           <div className="hero bg-base-200 min-h-screen flex items-center justify-center p-4">
  <div className="w-full max-w-md lg:w-1/4 lg:flex lg:flex-col lg:items-center">

  
    <div className="card bg-blue-50 w-full border-blue-500 border-2 shadow-2xl">
      <div className="card-body">
        <h1 className='font-black text-2xl'>Sign Up Now!</h1>
        <form onSubmit={handleSignUp} className="fieldset">
          <label className="label">Name</label>
          <input required type="text" name='name' className="input input-bordered w-full" placeholder="Name" />
          <label className="label">Photo URL</label>
          <input required type="text" name='photo' className="input input-bordered w-full" placeholder="Photo URL" />
          <label className="label">Email</label>
          <input required type="email" name='email' className="input input-bordered w-full" placeholder="Email" />
          <label className="label">Password</label>
          <input required type="password" name='password' className="input input-bordered w-full" placeholder="Password" pattern="^(?=.*[a-z])(?=.*[A-Z]).{6,}$" />
          <button type='submit' className="btn btn-neutral mt-4 w-full">Sign Up</button>
        </form>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default SignUp;