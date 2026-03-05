
import { useEffect, useState } from 'react';

//For a plank, we will be counting down from 30 seconds. 

function NewExercise({ setExercise }) {

const  [countdown, setCountdown] = useState(30); //As always, create states for the countdown and timer. Starting at 30 this time, since we are counting down.
const [timerRunning, setTimerRunning] = useState(false);

useEffect(() => {
    
    if (timerRunning === true) {  //is this running? same logic as duration.
        const timerStorageThing = setInterval(() => {
            setCountdown(countdown => countdown-1); //descending so it's -1
        }, 1000);

        return () => clearInterval(timerStorageThing);
    }
    
}, [timerRunning])

useEffect(() => {
    
    if (countdown <= 0) {  //can't have negative numbers, so if we hit 0 we have to find a way to stop the timer.
            setCountdown(0); //we are at ZERO
            setTimerRunning(false); //timer is false bc it can't run anymore/won't run anymore
    }
 
}, [countdown])

 return (
        <div className="NewExercise">
            <h2>Plank</h2>
            <p>An isometric core exercise that involves maintaining a position similar to a push-up for the maximum possible time.</p>
            <p>Timer: {countdown} </p>


            <div className="buttons">
            <button onClick={() => setTimerRunning(true)}>Start</button> {/*makes this actually start*/}
            <button onClick={() => {setCountdown(30); setTimerRunning(false);}}>Reset</button> {/*go back to 30*/}
            <button onClick={() => setExercise(null)}>Return</button>
            </div>
        </div>
    );

}

export default NewExercise;