import React from "react";
import StudentDetails from "./StudentDetails";
import { BrowserRouter, Routes, Route, Link } from "react-router";
const Colleges = () => {
  return (
    <div className="details">
      <h3>Department</h3>
      <div>
        <h2>Student Details</h2>

        <Link to="/studentDetails">Get Details</Link>
        <Routes>
          <Route path="/studentDetails" element={<StudentDetails />}></Route>
        </Routes>
      </div>
      <h3>Number </h3>
    </div>
  );
};

export default Colleges;
