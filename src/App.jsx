import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div>
       <div className="topnav">
          <a href="#"> Home </a>
          <a href="#"> Contents </a>
          <a href="#"> Sign out </a>
       </div>
       <div>
         <h1>WELCOME!</h1>
         <h3>Find capstone and researches here!</h3>
       </div>
        <div className="table-container">
          <table>
            <thead>
        <tr>
          <button><img src="plus.jpg" alt="search icon" className='plus' /></button>
          <th>Year</th>
          <th>Course</th>
          <th>Adviser</th>
          <th>Title</th>
          <th>Authors</th>
        </tr> 
            </thead>
           </table>
        </div>
    </div>
  );
}

export default App;

