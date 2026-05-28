import { useState, useEffect } from "react";
import "./App.css";
import DrumPad from "./DrumPad"
import SoundBank from "./SoundBank"
import Controls from "./Controls"

function App() {

  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isOverdubbing, setIsOverdubbing] = useState(false);
  const [recordedSequence, setRecordedSequence] = useState([]);
  const [currentSequence, setCurrentSequence] = useState([]);

  const playSound = (key) => {
    if (SoundBank[key]){
    const audio = new Audio(SoundBank[key]);
    audio.play();
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    setRecordedSequence([]);
    setCurrentSequence([]);
  }

  const stopAll = () => {
    setIsRecording(false);
    setIsPlaying(false);
    setIsOverdubbing(false);
  }

  const playRecordedSequence = () => {
    console.log("Playing recorded sequence:", recordedSequence);
    setIsPlaying(true);
    recordedSequence.forEach((key, index) => {
      setTimeout(() => {
        playSound(key);
      }, index * 1000);
    })
    setIsPlaying(false);
  }

  const startOverdubbing = () => {
    setIsOverdubbing(true);
    setRecordedSequence((prevSequence) => [...prevSequence, ...currentSequence])
  }

  const handleKeyDown = (event) => {
    const key = event.key.toLowerCase();
    if (SoundBank[key]) {
      if(isRecording) {
        setCurrentSequence((prev) => [...prev,key]);
      }
      if(isOverdubbing) {
        setCurrentSequence((prev) => [...prev,...key])
      }
      playSound(key);
    }
  };
  
  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isRecording, isOverdubbing])

  return (
    <div className="App">
      <h1>Press A, S, D, F to Play Sounds</h1>
      <div className="buttons">
        {Object.keys(SoundBank).map((key) => (
          <DrumPad key={key} keyTrigger={key} playSound={playSound} />
        ))}
      </div>
      <Controls
        startRecording={startRecording}
        playRecordedSequence={playRecordedSequence}
        startOverdubbing={startOverdubbing}
        stopAll={stopAll}
        isRecording={isRecording}
        isPlaying={isPlaying}
        isOverdubbing={isOverdubbing}
      />
    </div>
  );
}

export default App;