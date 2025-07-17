import { useState } from "react"
import QuestionCard from "./Components/QuestionCard"
import { questions } from "./constants/questions"

function App() {
  const [currentQuestion,setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [isFinished, setIsFinished] = useState(false)
  const [showFeedback,setShowFeedBack] = useState(false)

  const handleAnswer = (option) =>{
     if (showFeedback) return;
      setShowFeedBack(true) // <-- Add this line
     setSelectedOption(option)
     if (option === questions[currentQuestion].answer){
      setScore(score +1)
     }
  }

  const goToNext = () =>{
    if (currentQuestion +1 < questions.length){
      setCurrentQuestion(currentQuestion +1)
      setShowFeedBack(false)
      setSelectedOption(null)
    } else{
      setIsFinished(true)
    }
  }

  

  return (
    <>
   <div className="bg-screen w-full min-h-screen flex items-center  justify-center">
    <div className="flex flex-col w-full  p-4 sm:w-1/2 text-white ">
    <p cl>score:{score}</p>
       <div className="text-center mb-5 text-white">
          <h1 className="text-rose-500 text-3xl font-bold">React Quiz</h1>
          <p>Test Your Knowledge</p>
       </div>
       {!isFinished ? (
        <>
 <QuestionCard showFeedback={showFeedback} onAnswer={handleAnswer} constants={questions[currentQuestion]} selected={selectedOption} current={currentQuestion} total={questions.length}/>
       <div className="text-center mt-4">
        {showFeedback && (
          <button onClick={goToNext} className="bg-gradient-to-r from-rose-600 to-rose-400 px-4 py-2 text-md font-medium">
            {(currentQuestion +1 < questions.length)? "Continue" : "See Results" }
          </button>
        )}
       </div>
        </>
       ) : (
        <>  
        <div className="text-center ">
          <h2 className="text-2xl font-medium text-rose-500">Quiz Completed</h2>
          <p className="text-md">Your is {score} out of {questions.length} and it is {Math.round((score/questions.length)*100)}% </p>
        </div>
        </>
       )}

      
    </div>
    </div>  
     
    </>
  )
}

export default App
