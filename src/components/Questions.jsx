import React, { useEffect, useState } from 'react';

export default function Question({ data, number, total, onAnswer }) {
    const [select, setSelect] = useState(null);
    const [timer, setTimer] = useState(30);
    const [textCol, setTextCol]=useState("black");

    useEffect(() => {
        setTimer(30);
        setSelect(null)
    }, [data])

    useEffect(() => {
        if (timer === 0) {
            handleSubmit();
            return;
        }

        const interval = setInterval(() => {
            setTimer((prev => prev - 1))
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);


    useEffect(() => {
        if (timer < 11){
            setTextCol("red");
        } 
        else {
            setTextCol("black");
        }
    }, [timer]);

    const handleSubmit = () => {
        const answer = select !== null ? select : -1;
        onAnswer(answer);
    };

    return (
        <div >
            <h2 className='text-2xl font-semibold mt-6 mb-5 '>
                Question {number} of {total}
            </h2>

            <p className="mb-4">{data.question}</p>

            <div className='mb-4 font-bold' style={{color: textCol}}>
                Time Left : {timer} sec
            </div>

            <div className='space-y-2'>
                {data.options.map((opt, idx) => (
                    <button
                        key={idx}
                        className={`w-full hover:bg-violet-300 p-2 rounded border border-violet-900 ${select === idx ? "bg-violet-400" : "bg-white"
                            }`}
                        onClick={() => setSelect(idx)}
                    >
                        {opt}
                    </button>
                ))}
            </div>
            <button
                className='mt-4 px-4 py-2 bg-violet-600 text-white rounded hover:opacity-90'
                onClick={handleSubmit}
                disabled={select === null}>
                Next Question
            </button>
        </div >
    )
}