import React, { useRef, useState } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  let [index, setIndex] = useState(0);
  let [questions, setQuestions] = useState(data[index]);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  let optionArray = [option1, option2, option3, option4];

  const checkAnswer = (e, ans) => {
    if (lock === false) {
      if (questions.ans === ans) {
        e.target.classList.add("qa-correct");
        console.log("correct");
        setLock(true);

        setScore((score) => score + 1);
      } else {
        e.target.classList.add("qa-wrong");
        console.log("wrong");
        setLock(true);

        optionArray[questions.ans - 1].current.classList.add("qa-correct");
      }
    }
  };

  const nextBtn = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        // alert(`Quiz ended! Your score is ${score} out of ${data.length}`);
      }
      setIndex(++index);
      setQuestions(data[index]);
      setLock(false);

      optionArray.forEach((option) => {
        option.current.classList.remove("qa-correct");
        option.current.classList.remove("qa-wrong");
      });
    }
  };

  const resetBtn = () => {
    setIndex(0);
    setQuestions(data[0]);
    setLock(false);
    setScore(0);
    setResult(false);
  };

  return (
    <div className="flex flex-col h-[80vh] w-[80vh] m-10 p-4 xl:p-10 gap-3 xl:gap-5 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl xl:text-4xl font-bold">Quiz App</h1>
      <hr className="border-t-[4px] border-blue-600" />
      {result === true ? (
        <>
          <div className="flex text-2xl xl:text-4xl mt-20">
            Your Final Score is {score} out of {data.length}
          </div>
          <div className="flex justify-center mt-50">
            <button className="qa-btn" onClick={resetBtn}>
              Restart Quiz
            </button>
          </div>
        </>
      ) : (
        <>
          <h2 className="xl:text-2xl">
            {index + 1}. {questions.question}
          </h2>
          <ul>
            <li
              ref={option1}
              className="qa-li"
              onClick={(e) => {
                checkAnswer(e, 1);
              }}
            >
              {questions.option1}
            </li>
            <li
              ref={option2}
              className="qa-li"
              onClick={(e) => {
                checkAnswer(e, 2);
              }}
            >
              {questions.option2}
            </li>
            <li
              ref={option3}
              className="qa-li"
              onClick={(e) => {
                checkAnswer(e, 3);
              }}
            >
              {questions.option3}
            </li>
            <li
              ref={option4}
              className="qa-li"
              onClick={(e) => {
                checkAnswer(e, 4);
              }}
            >
              {questions.option4}
            </li>
          </ul>
          <button className="qa-btn" onClick={nextBtn}>
            Next
          </button>
          <div className="qa-index">
            {index + 1} of {data.length} questions
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;
