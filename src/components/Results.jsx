import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { score, total, answers, questions } = state;

  const highScore=localStorage.getItem("highScore")||0;

  if(score>highScore){
    localStorage.setItem("highScore",score);
  }

  return (
    <div className="min-h-screen w-screen bg-purple-100 flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        <h2 className="text-3xl font-bold mb-6 text-center">Results</h2>

        {/* Highlighted score */}
        <p className="mb-8 text-xl font-semibold text-center">
          You scored{" "}
          <span className="text-3xl font-bold text-violet-700 bg-violet-200 px-3 py-1 rounded">
            {score}
          </span>{" "}
          / {total}
        </p>

        <p className="mb-8 text-lg text-center text-gray-700">
          Your High Score:{" "}
          <span className="font-bold text-purple-800">{localStorage.getItem("highScore")}</span>
        </p>

        {questions.map((q, idx) => {
          const isCorrect = answers[idx].select === q.correct;

          return (
            <div
              key={idx}
              className={`mb-4 p-4 rounded-lg shadow ${
                isCorrect ? "bg-green-100" : "bg-red-100"
              }`}
            >
              <p className="font-semibold mb-2">{q.question}</p>

              <p className="mb-1">
                <span className="font-medium">Your answer:</span>{" "}
                {answers[idx].select === -1
                  ? "No Answer"
                  : q.options[answers[idx].select]}
              </p>

              <p>
                <span className="font-medium">Correct answer:</span>{" "}
                <span className="text-green-700 font-bold">{q.options[q.correct]}</span>
              </p>
            </div>
          );
        })}

        <button
          onClick={() => navigate("/")}
          className="mt-8 px-6 py-3 bg-violet-600 text-white font-semibold rounded-lg shadow hover:bg-violet-700 transition w-full"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
