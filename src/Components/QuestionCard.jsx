import React from 'react'

const QuestionCard = ({constants,onAnswer,showFeedback,selected,current,total}) => {
    const {question,options,answer} = constants;
      const getButtonStyle = (option) => {

  if (!showFeedback){
     return ' bg-rose-500 hover: hover:scale-[1.02]';
    }
  if (option === answer) return 'bg-emerald-600';
  if (option === selected) return 'bg-rose-600';
  console.log(option, answer, selected, showFeedback);
  return 'bg-gray-600'; // <-- Add this line
}
  
  return (
    <div className='flex flex-col items-center text-white bg-questioncard p-4 rounded w-full shadow-2xl '>
        <div className='flex justify-between items-center w-full font-sm px-4'>
           <h2 className='text-lg font-md'>{current +1} of {total}</h2>
           <span className='bg-gray-500 py-2 px-2 rounded-4xl text-md font-medium'>
            {selected ?
             Math.round((current +1) / total * 100  ) + '% complete'  
             :Math.round((current) / total * 100  ) + '% complete'  }
           </span>
        </div>
        <div className=' p-2 rounded-xl font-medium text-xl'>
          <p>{question}</p>
        </div>
       <div className='grid  gap-4 w-full'>
          {options.map((option,index) =>(
            <button key={index} onClick={()=> onAnswer(option)}  disabled={showFeedback} className={`text-left px-4 py-2 rounded-xl text-md ${getButtonStyle(option)}`}> 
               {option}
            </button>
          ))}
       </div>
    </div>
  )
}

export default QuestionCard