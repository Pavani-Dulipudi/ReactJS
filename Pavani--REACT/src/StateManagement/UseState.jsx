import { useState } from 'react';

function ViratBatting() {
  const [score, setScore] = useState(10); 

  function hitFour() {
    setScore(score + 4); 
  }

  function hitSix() {
    setScore(score + 6);  
  }

  function resetScore() {
    setScore(0); 
    }

  return (
    <div>
      <h2> Virat's Score: {score}</h2>
      <button onClick={hitFour}>Hit 4️</button>
      <button onClick={hitSix}>Hit 6️</button>
      <button onClick={resetScore}>Reset Score</button>
    </div>
  );
}
export default ViratBatting