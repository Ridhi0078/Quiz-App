import React, { useState, useEffect } from 'react'
import Question from './Questions'
import { useNavigate } from 'react-router-dom';
import he from "he";   // import

export default function QuizApp() {
    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const handleBeforeUnload = () => {
            localStorage.setItem("highScore", 0);
        };

        window.addEventListener("beforeunload", handleBeforeUnload);

        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, []);

    // fetch questions
    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                setLoading(true);

                const res = await fetch(
                    "https://opentdb.com/api.php?amount=10&category=18&difficulty=medium&type=multiple"
                );

                const data = await res.json();

                const quizque = data.results.map((q) => {
                    // decode everything from API
                    const question = he.decode(q.question);
                    const correctAnswer = he.decode(q.correct_answer);
                    const incorrectAnswers = q.incorrect_answers.map(a => he.decode(a));

                    const options = [...incorrectAnswers];
                    const correctIdx = Math.floor(Math.random() * 4);
                    options.splice(correctIdx, 0, correctAnswer);

                    return {
                        question,
                        options,
                        correct: correctIdx,
                    };
                });

                setQuestions(quizque);
                setLoading(false);
            }
            catch (err) {
                setError(err.message || err);
                setLoading(false);
            }
        };

        fetchQuestions();
    }, []);


    const handleAnswer = (select) => {
        const correct = questions[current].correct;
        let updatedScore = score;

        if (select === correct) {
            updatedScore = score + 1;
            setScore(updatedScore);
        }

        const newAnswers = [...answers, { select, correct }]
        setAnswers(newAnswers);

        if (current + 1 < questions.length) {
            setCurrent(current + 1);
        }
        else {
            // Saving high score to localStorage
            const previousHigh = localStorage.getItem("highScore") || 0;
            if (score + (select === questions[current].correct ? 1 : 0) > previousHigh) {
                localStorage.setItem("highScore", score + (select === questions[current].correct ? 1 : 0));
            }

            navigate("/results", {
                state: {
                    score: updatedScore,
                    total: questions.length,
                    answers: newAnswers,
                    questions,
                }
            })
        };
    }

    if (loading) {
        return <div className=' text-2xl p-4 text-center'>Loading questions...</div>
    }

    if (error) {
        return <div className='p-6 text-center text-red-500'>{error}</div>
    }

    return (
        <div className="flex items-center justify-center h-screen w-screen bg-violet-300">
            <div className="max-w-lg w-full p-6 text-center">
                <h1 className="text-4xl font-bold mb-6 text-black">
                    Quiz App
                </h1>
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <Question
                        data={questions[current]}
                        number={current + 1}
                        total={questions.length}
                        onAnswer={handleAnswer}
                    />
                </div>
            </div>
        </div>
    );
}
