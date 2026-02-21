// import React from 'react'
// import { useRef } from 'react'
// import { Link, useNavigate } from 'react-router-dom';
// import axios from "../axiosConfig"
// function Register() {
// const navigate=useNavigate()
//  const userNameDom=useRef(null);
//  const firstNameDom=useRef(null);
//  const lastNameDom=useRef(null);
//  const emailDom=useRef(null);
//  const passwordDom=useRef(null);

//  async function handleSubmit(e) {
//     e.preventDefault();
//     const usernameValue=userNameDom.current.value;
//     const firstnameValue=firstNameDom.current.value;
//     const lastnameValue=lastNameDom.current.value;
//     const emailValue=emailDom.current.value;
//     const passwordValue=passwordDom.current.value;

//     if(!usernameValue || !firstnameValue ||!lastnameValue ||!emailValue ||!passwordValue){
//         alert("please enter all the required fields");
//         return;
//     }

//     try {
//         await axios.post("/users/register",{username:usernameValue,firstname:firstnameValue,lastname:lastnameValue,email:emailValue,password:passwordValue})
//         alert("registered successfully.please login ")
//         navigate("/login")

//     } catch (error) {
//         alert("something went wrong")
//         console.log(error.response)
//     }
//  }
//   return (
//     <section>
//         <form onSubmit={handleSubmit} action="">
//             <div>
//                 <span>username:---</span>
//                 <input ref={userNameDom} type="text" placeholder='username'/>
//             </div>
//             <br /><br />
//             <div>
//                 <span>first name:---</span>
//                 <input ref={firstNameDom} type="text" placeholder='firstname'/>
//             </div>
//             <br /><br />
//             <div>
//                 <span>last name:---</span>
//                 <input ref={lastNameDom} type="text" placeholder='last name'/>
//             </div>
//              <br /><br />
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
//             <button type='submit'>Register</button>
//         </form>
//           <Link to={"/login"}>login</Link>
//     </section>
//   )
// }

// export default Register

import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../axiosConfig';
import './Register.css';  // Import the Register.css

function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const userNameDom = useRef(null);
  const firstNameDom = useRef(null);
  const lastNameDom = useRef(null);
  const emailDom = useRef(null);
  const passwordDom = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const usernameValue = userNameDom.current.value;
    const firstnameValue = firstNameDom.current.value;
    const lastnameValue = lastNameDom.current.value;
    const emailValue = emailDom.current.value;
    const passwordValue = passwordDom.current.value;

    if (!usernameValue || !firstnameValue || !lastnameValue || !emailValue || !passwordValue) {
      setError('Please enter all the required fields');
      return;
    }

    if (passwordValue.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setLoading(true);
    try {
      await axios.post('/users/register', {
        username: usernameValue,
        firstname: firstnameValue,
        lastname: lastnameValue,
        email: emailValue,
        password: passwordValue
      });
      
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      setError(error?.response?.data?.msg || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-container">
      <h2 className="register-title">Create Account 📝</h2>
      
      {error && <div className="register-alert register-alert-danger">{error}</div>}
      {success && <div className="register-alert register-alert-success">{success}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="register-form-group">
          <label htmlFor="username">Username</label>
          <input
            ref={userNameDom}
            type="text"
            id="username"
            className="register-form-control"
            placeholder="Choose a username"
            autoComplete="username"
          />
        </div>

        <div className="register-form-row">
          <div className="register-form-group">
            <label htmlFor="firstname">First Name</label>
            <input
              ref={firstNameDom}
              type="text"
              id="firstname"
              className="register-form-control"
              placeholder="First name"
              autoComplete="given-name"
            />
          </div>

          <div className="register-form-group">
            <label htmlFor="lastname">Last Name</label>
            <input
              ref={lastNameDom}
              type="text"
              id="lastname"
              className="register-form-control"
              placeholder="Last name"
              autoComplete="family-name"
            />
          </div>
        </div>

        <div className="register-form-group">
          <label htmlFor="email">Email Address</label>
          <input
            ref={emailDom}
            type="email"
            id="email"
            className="register-form-control"
            placeholder="Enter your email"
            autoComplete="email"
          />
        </div>

        <div className="register-form-group">
          <label htmlFor="password">Password</label>
          <input
            ref={passwordDom}
            type="password"
            id="password"
            className="register-form-control"
            placeholder="Create a password (min. 8 characters)"
            autoComplete="new-password"
          />
        </div>

        <button 
          type="submit" 
          className="register-btn"
          disabled={loading}
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <div className="register-link">
        Already have an account?
        <Link to="/login">Sign in</Link>
      </div>
    </div>
  );
}

export default Register;