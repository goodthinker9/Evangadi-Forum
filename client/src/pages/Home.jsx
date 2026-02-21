// import React from 'react'
// import { useContext } from 'react'
// import { AppState } from '../App'
// function Home() {
//     useContext(AppState)
//     //const abc = useContext(AppState) console.log(abc) result user and setuser objects the we distructure

//     const {user}=useContext(AppState)
//   return (
//     <div>
//         <h1>home</h1>
//         <br />
//         <br />
//         <br />
//         <h2>wellcome:{user.username}</h2>
//     </div>
//   )
// }

// export default Home

import React, { useContext } from 'react';
import { AppState } from '../App';
import './Home.css';

function Home() {
  const { user } = useContext(AppState);

  return (
    <div className="home-container">
      <div className="welcome-header">
        <h1>Welcome to Evangadi Forum</h1>
        <h2>
          Hello, <span>{user.username || 'Guest'}</span>! 👋
        </h2>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">💬</div>
          <h3>Join Discussions</h3>
          <p>Participate in engaging conversations with community members</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">❓</div>
          <h3>Ask Questions</h3>
          <p>Get answers to your technical questions from experts</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🎯</div>
          <h3>Share Knowledge</h3>
          <p>Help others by sharing your expertise and experience</p>
        </div>
      </div>
    </div>
  );
}

export default Home;