//Push-ups
//https://www.geeksforgeeks.org/reactjs/how-to-create-a-simple-counter-using-reactjs/ for help making a counter

import { useState } from 'react';

function RepetitionExercise({ setExercise }) {

const [reps, setReps] = useState(0);

    return (
        <div className="Repetition">
            <h2>Push-ups</h2>
            <p>A common strength training exercise performed in a prone position, lying horizontal and face down, raising and lowering the body using the arms.</p>
            <p>Reps: {reps}</p>

            <div className="buttons">
            <button onClick={() => setReps(reps + 1)}>Complete Rep</button> {/*add reps every click*/}
            <button onClick={() => setReps(0)}>Reset</button> {/*go back to 0*/}
            <button onClick={() => setExercise(null)}>Return</button>
            </div>
        </div>
    );
}

export default RepetitionExercise;