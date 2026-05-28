import React from "react";

const DrumPad = ({ keyTrigger, playSound }) => {
    return (
        <button onClick={() => playSound(keyTrigger)}>
            {keyTrigger.toUpperCase()}
        </button>
    )
}

export default DrumPad;
