import React from "react";
import "./Quiz.css";

const Quiz = () => {
  return (
    <div className="flex flex-col h-[80vh] m-10 p-10 gap-4 bg-white rounded-lg shadow-lg">
      <h1 className="text-4xl font-bold">Quiz App</h1>
      <hr className="border-t-[4px] border-amber-600" />
      <h2 className="text-2xl">
        Which device is required for the Internet connection?
      </h2>
      <ul>
        <li className="qa-li">Modem</li>
        <li className="qa-li">Router</li>
        <li className="qa-li">LAN Cable</li>
        <li className="qa-li">Pen Drive</li>
      </ul>
      <button className="qa-btn">Next</button>
      <div className="index">1 of 5 questions</div>
    </div>
  );
};

export default Quiz;
