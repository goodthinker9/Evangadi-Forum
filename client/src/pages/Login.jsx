import React from 'react'
import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from "../axiosConfig"
function Login() {
    const navigate=useNavigate()
    const emailDom=useRef(null);
    const passwordDom=useRef(null);

 async function handleSubmit(e) {
    e.preventDefault();
    const emailValue=emailDom.current.value;
    const passwordValue=passwordDom.current.value;

    if(!emailValue ||!passwordValue){
        alert("please enter all the required fields");
        return;
    }

    try {
        //you can write const response and access   localStorage.setItem("token",response.data.token)
        const {data}=await axios.post("/users/login",{email:emailValue,password:passwordValue})
        alert("login successfully ")

        localStorage.setItem("token",data.token)
        // navigate("/")
        console.log(data)

    } catch (error) {
        alert(error?.response?.data?.msg)
        console.log(error.response.data)
    }
 }


  return (
    <section>
        <form onSubmit={handleSubmit} action="">
            <div>
                <span>email:---</span>
                <input ref={emailDom} type="text" placeholder='email'/>
            </div>
             <br /><br />
            <div>
                <span>password:---</span>
                <input ref={passwordDom} type="text" placeholder='password'/>
            </div>
             <br /><br />
            <button type='submit'>login</button>
        </form>
        <Link to={"/register"}>register</Link>
    </section>
  )
}

export default Login