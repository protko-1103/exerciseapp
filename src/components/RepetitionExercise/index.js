//Push-ups
//https://www.geeksforgeeks.org/reactjs/how-to-create-a-simple-counter-using-reactjs/ for help making a counter

import { useState } from 'react';

function RepetitionExercise() {

const [reps, setReps] = useState(0);

    return (
        <div className="Repetition">
            <h2>Push-ups</h2>
            <p>Reps: {reps}</p>
            <button onClick={() => setReps(reps + 1)}>Complete Rep</button> {/*add reps every click*/}
            <button onClick={() => setReps(0)}>Reset</button> {/*go back to 0*/}
            <button>Return</button> {/*Doesn't work :P*/}
        </div>
    );
}

export default RepetitionExercise;