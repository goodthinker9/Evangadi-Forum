// import React from 'react'
// import { useRef } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from "../axiosConfig"
// function Login() {
//     const navigate=useNavigate()
//     const emailDom=useRef(null);
//     const passwordDom=useRef(null);

//  async function handleSubmit(e) {
//     e.preventDefault();
//     const emailValue=emailDom.current.value;
//     const passwordValue=passwordDom.current.value;

//     if(!emailValue ||!passwordValue){
//         alert("please enter all the required fields");
//         return;
//     }

//     try {
//         //you can write const response and access   localStorage.setItem("token",response.data.token)
//         const {data}=await axios.post("/users/login",{email:emailValue,password:passwordValue})
//         alert("login successfully ")

//         localStorage.setItem("token",data.token)
//         // navigate("/")
//         console.log(data)

//     } catch (error) {
//         alert(error?.response?.data?.msg)
//         console.log(error.response.data)
//     }
//  }


//   return (
//     <section>
//         <form onSubmit={handleSubmit} action="">
//             <div>
//                 <span>email:---</span>
//                 <input ref={emailDom} type="text" placeholder='email'/>
//             </div>
//              <br /><br />
//             <div>
//                 <span>password:---</span>
//                 <input ref={passwordDom} type="text" placeholder='password'/>
//             </div>
//              <br /><br />
//             <button type='submit'>login</button>
//         </form>
//         <Link to={"/register"}>register</Link>
//     </section>
//   )
// }

// export default Login

import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../axiosConfig';
import './Login.css';  // Import the Login.css

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const emailDom = useRef(null);
  const passwordDom = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    
    const emailValue = emailDom.current.value;
    const passwordValue = passwordDom.current.value;

    if (!emailValue || !passwordValue) {
      setError('Please enter all the required fields');
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post('/users/login', {
        email: emailValue,
        password: passwordValue
      });
      
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (error) {
      setError(error?.response?.data?.msg || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <h2 className="login-title">Welcome Back! 👋</h2>
      
      {error && <div className="login-alert login-alert-danger">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="login-form-group">
          <label htmlFor="email">Email Address</label>
          <input
            ref={emailDom}
            type="email"
            id="email"
            className="login-form-control"
            placeholder="Enter your email"
            autoComplete="email"
          />
        </div>

        <div className="login-form-group">
          <label htmlFor="password">Password</label>
          <input
            ref={passwordDom}
            type="password"
            id="password"
            className="login-form-control"
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </div>

        <button 
          type="submit" 
          className="login-btn"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <div className="login-link">
        Don't have an account?
        <Link to="/register">Sign up</Link>
      </div>
    </div>
  );
}

export default Login;