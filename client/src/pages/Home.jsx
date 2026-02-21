import React from 'react'
import { useContext } from 'react'
import { AppState } from '../App'
function Home() {
    useContext(AppState)
    //const abc = useContext(AppState) console.log(abc) result user and setuser objects the we distructure

    const {user}=useContext(AppState)
  return (
    <div>
        <h1>home</h1>
        <br />
        <br />
        <br />
        <h2>wellcome:{user.username}</h2>
    </div>
  )
}

export default Home