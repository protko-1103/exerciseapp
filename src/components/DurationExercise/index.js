//Running
//https://dev.to/kartikbudhraja/building-a-stopwatch-in-react-1nb3 used this to help set up some stopwatch logic
//https://www.w3schools.com/react/react_useeffect.asp this also helped, especially with useeffect and the dependency array logic (used the example with the count variable updating)
//https://www.w3schools.com/jsref/met_win_clearinterval.asp and this to help with clearing the interval, this keeps everything in order when it gets stopped and prevents potential malfunctions. helped me understand why the first link used it/why i would need it.
//https://javascript.plainenglish.io/react-timer-7bbb321cbb4f used this for formatting help
//https://www.tutorialspoint.com/how-to-convert-javascript-seconds-to-minutes-and-seconds this also helped with the formatting/timer

import { useEffect, useState } from 'react';

function DurationExercise({ setExercise }) {

const [time, setTime] = useState(0); 
//just like before, we need to establish a state for the timer. by default, it'll start from 0, but we can change it with setTime.
const [timerRunning, setTimerRunning] = useState(false); //same idea, except we're going to use this to establish if it is even running. if it is running (the user must start it via button click), then it can start to increment on its own.
useEffect(() => {
   
    if (timerRunning === true) {
        const timerStorageThing = setInterval(() => {
            setTime(time => time+1);
        }, 1000);

        return () => clearInterval(timerStorageThing);
    }
    
}, [timerRunning]); //run the effect whenever something happens to this. so if it starts, something happened to it because it got set to true, which means this will now run.

//in order to format things properly with the padded digits 00:00, we need to store the minutes and seconds into separate variables using the time state.
//this is how we are able to display them as such in the JSX below.
//.slice(-2) will prevent this from showing up as 0010 and show 10 instead. this is here for visual clarity.

    
    let min = ("0" + Math.floor(time / 60)).slice(-2); //how many whole number minutes?
    let sec = ("0" + Math.floor(time % 60)).slice(-2); //how many leftover seconds remain?



    return (
        <div className="Duration">
            <h2>Running</h2>
            <p>The action or movement of propelling yourself forward rapidly on foot.</p>
            <p>Timer: {min}:{sec} </p>

            <div className="buttons">
            <button onClick={() => setTimerRunning(true)}>Start</button> {/*makes this actually start*/}
            <button onClick={() => {setTime(0); setTimerRunning(false);}}>Reset</button> {/*go back to 0*/}
            <button onClick={() => setExercise(null)}>Return</button>  
            </div>

        </div>
    );
}


export default DurationExercise;