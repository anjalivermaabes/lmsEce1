import React from "react";

function App() {
  return (
    
    <div className="Student-Details">
      <h1>Student Profile Card</h1>
      <div className="card">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk9eYfN-H53Z8EIdKR14fEJd-6JRtO6K6VZZSIi3eZmQ&s=10"
        alt="Student"
        className="profile-img"
      />

      <p><b>Name :</b> Rahul Sharma</p>
      <p><b>Course :</b> B.Tech CSE</p>
      <p><b>Year :</b> 3rd Year</p>
      <p><b>CGPA :</b> 8.5</p>
    </div>

    <div className="card1">
      <img src="https://i.pinimg.com/originals/3c/41/74/3c4174e926c0058a63b9d9f2ca164f02.jpg"
        alt="Student"
        className="profile-img"
      />

      <p><b>Name :</b> Priya Singh</p>
      <p><b>Course :</b>BCA</p>
      <p><b>Year :</b> 2nd Year</p>
      <p><b>CGPA :</b> 9.1</p>
    </div>
    
  );
}

export default App;