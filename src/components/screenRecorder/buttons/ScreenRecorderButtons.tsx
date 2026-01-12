import { useState } from 'react'
import StartButton from "./StartButton";
import StopButton from "./StopButton";
import PauseButton from "./PauseButton";
import useRecorderTimer from '../../../hooks/useRecorderTimer';
import useScreenRecorder from '../../../hooks/useScreenRecorder';

type ScreenRecorderButtonsProps = {
    timer: ReturnType<typeof useRecorderTimer>,
    record: ReturnType<typeof useScreenRecorder>
}

export default function ScreenRecorderButtons({timer, record}: ScreenRecorderButtonsProps) {
    const [isRecording, setIsRecording] = useState<boolean>(false);
    const [isPaused, setIsPaused] = useState<boolean>(false);

    function handleStart() {
        record.startRecording();
        setIsRecording(true);
        timer.startTimer();
    }

    function handleStop() {
        record.stopRecording();
        setIsRecording(false);
        setIsPaused(false);
        timer.resetTimer();
    }

    function handleTogglePause() {
        record.togglePause();
        setIsPaused((prev) => !prev);
    }

    function handlePauseRecordWithTimer() {
        if (isPaused) {
        timer.startTimer();
        } else {
        timer.stopTimer();
        }

        handleTogglePause();
    }

  return (
     <div className="screen-btns">
        <StartButton 
          onStart={handleStart} 
          isRecording={isRecording} 
        />
        <StopButton 
          onStop={handleStop} 
          isRecording={isRecording} 
        />
        <PauseButton 
          onTogglePause={handlePauseRecordWithTimer} 
          isRecording={isRecording} 
          isPaused={isPaused} 
        />
      </div>
  )
}
