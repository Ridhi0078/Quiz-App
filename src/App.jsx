import React from 'react'
import { Routes, Route} from 'react-router-dom';
import QuizApp from './components/QuizApp'
import Results from './components/Results'
import Home from './components/Home';

export default function App(){

  return (
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/quiz' element={<QuizApp/>}/>
        <Route path='/results' element={<Results/>}/>
      </Routes>
  );
}
