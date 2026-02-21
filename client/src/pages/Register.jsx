import React from 'react'
import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from "../axiosConfig"
function Register() {
const navigate=useNavigate()
 const userNameDom=useRef(null);
 const firstNameDom=useRef(null);
 const lastNameDom=useRef(null);
 const emailDom=useRef(null);
 const passwordDom=useRef(null);

 async function handleSubmit(e) {
    e.preventDefault();
    const usernameValue=userNameDom.current.value;
    const firstnameValue=firstNameDom.current.value;
    const lastnameValue=lastNameDom.current.value;
    const emailValue=emailDom.current.value;
    const passwordValue=passwordDom.current.value;

    if(!usernameValue || !firstnameValue ||!lastnameValue ||!emailValue ||!passwordValue){
        alert("please enter all the required fields");
        return;
    }

    try {
        await axios.post("/users/register",{username:usernameValue,firstname:firstnameValue,lastname:lastnameValue,email:emailValue,password:passwordValue})
        alert("registered successfully.please login ")
        navigate("/login")

    } catch (error) {
        alert("something went wrong")
        console.log(error.response)
    }
 }
  return (
    <section>
        <form onSubmit={handleSubmit} action="">
            <div>
                <span>username:---</span>
                <input ref={userNameDom} type="text" placeholder='username'/>
            </div>
            <br /><br />
            <div>
                <span>first name:---</span>
                <input ref={firstNameDom} type="text" placeholder='firstname'/>
            </div>
            <br /><br />
            <div>
                <span>last name:---</span>
                <input ref={lastNameDom} type="text" placeholder='last name'/>
            </div>
             <br /><br />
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
            <button type='submit'>Register</button>
        </form>
          <Link to={"/login"}>login</Link>
    </section>
  )
}

export default Register