import React from "react";

const Controls = ({
  startRecording,
  playRecordedSequence,
  startOverdubbing,
  stopAll,
  isRecording,
  isPlaying,
  isOverdubbing,
}) => {
  return (
    <div className="controls">
      <button
        onClick={startRecording}
        disabled={isRecording || isPlaying || isOverdubbing}
      >
        REC
      </button>
      <button
        onClick={playRecordedSequence}
        disabled={isRecording || isOverdubbing}
      >
        PLAY
      </button>
      <button
        onClick={stopAll}
        disabled={!isRecording && !isPlaying && !isOverdubbing}
      >
        STOP
      </button>
      <button
        onClick={startOverdubbing}
        disabled={isRecording || isOverdubbing || isPlaying}
      >
        OVERDUB
      </button>
    </div>
  );
};

export default Controls;