import './App.css';
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import NewExercise from "./components/NewExercise";
import { useState } from 'react';

//https://www.geeksforgeeks.org/reactjs/reactjs-state/ used this to help work out some logic and setup
//https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_interactivity_events_state and this to get a refresher on how buttons work/how to put onClick there bc i kept messing up syntax doing it from memory (lmao)


function App() {
//We want exerciseScreen to be the main screen. it offers the menu of buttons when at 0. we will use setExercise to change the state depending on the button pressed.
//Using if/else for this
//Depending on what the user presses, the appropriate component will be rendered.

const [exerciseScreen, setExercise] = useState(null);

if(exerciseScreen === "Push-ups"){

return(
  <RepetitionExercise setExercise={setExercise} />
);

}

else if(exerciseScreen === "Running"){

return(
  <DurationExercise setExercise={setExercise} />
);
}

else if(exerciseScreen === "Plank"){

return(
  <NewExercise setExercise={setExercise}/>
);

}

return(
      <div className="App">
          <h1>Exercise App</h1>
          <p>Select an exercise:</p>
      
      <div className="buttons">
          <button onClick={() => setExercise("Push-ups")} >Push-ups</button> 
          <button onClick={() => setExercise("Running")} >Running</button>
          <button onClick={() => setExercise("Plank")} >Plank</button>
      </div>

    </div>

);

}

export default App;

