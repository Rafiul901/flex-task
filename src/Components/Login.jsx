import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { useLocation, useNavigate } from 'react-router';
import app from '../Components/firebase.init'; 

import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

const Login = () => {
 const auth = getAuth(app);
 const provider = new GoogleAuthProvider
const handleGoogleSignIn =()=>{
signInWithPopup(auth,provider)
.then(result =>{
console.log(result);
}).catch(error =>{
  console.log(error);
})
}

    const {logIn}=use(AuthContext);
    const location = useLocation();
    console.log(location  );
    const navigate = useNavigate();
    const handleLogin =(e)=>{
        e.preventDefault();
         
       
        const email =e.target.email.value;
         const password =e.target.password.value;
         console.log(email,password);
         logIn(email,password)
            .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user);
    navigate(`${location.state ? location.state : '/'}`);
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorCode,errorMessage)
  });
}
    return (
        <div >
<div className="hero bg-base-200 min-h-screen flex items-center justify-center p-4">
  <div className="w-full max-w-md lg:w-1/4 lg:flex lg:flex-col lg:items-center">
    <button onClick={handleGoogleSignIn } className="btn border-blue-500 border-2 mb-5 bg-white text-black w-full lg:w-auto">
      <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <g>
          <path d="m0 0H512V512H0" fill="#fff"></path>
          <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path>
          <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path>
          <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
          <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path>
        </g>
      </svg>
      Login with Google
    </button>
    <p className='font-bold mb-3'>or</p>
    <div className="card bg-blue-50 w-full border-blue-500 border-2 shadow-2xl">
      <div className="card-body">
        <h1 className='font-black text-2xl'>Login Now!</h1>
        <form onSubmit={handleLogin} className="fieldset">
          <label className="label">Email</label>
          <input name='email' type="email" className="input input-bordered w-full" placeholder="Email" />
          <label className="label">Password</label>
          <input name='password' type="password" className="input input-bordered w-full" placeholder="Password" pattern="^(?=.*[a-z])(?=.*[A-Z]).{6,}$" />
          <button className="btn btn-neutral mt-4 w-full">Login</button>
        </form>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Login;