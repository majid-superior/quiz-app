import React from "react";
import Quiz from "./components/Quiz/Quiz";

const App = () => {
  return (
    <div className="flex justify-center h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <Quiz />
    </div>
  );
};

export default App;
