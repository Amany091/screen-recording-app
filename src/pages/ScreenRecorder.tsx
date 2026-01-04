import { useState } from 'react'
import '../styles/recordingStyle.css'
import useScreenRecorder from '../hooks/useScreenRecorder'
import StartButton from '../components/screenRecorder/buttons/StartButton';
import StopButton from '../components/screenRecorder/buttons/StopButton';
import PauseButton from '../components/screenRecorder/buttons/PauseButton';
import useRecorderTimer from '../hooks/useRecorderTimer';
import ScreenRecorderTimer from "../components/screenRecorder/ScreenRecorderTimer";

export default function ScreenRecorder() {
    const {startRecording, stopRecording, togglePause} = useScreenRecorder();
    const {startTimer, stopTimer, resetTimer, seconds} = useRecorderTimer()
     const [isRecording, setIsRecording] = useState<boolean>(false);
    const [isPaused, setIsPaused] = useState<boolean>(false);

    function handleStart(){
      startRecording()
      setIsRecording(true);
      startTimer()
    };

    function handleStop(){
      stopRecording()
      setIsRecording(false)
      setIsPaused(false)
      resetTimer()
    };

    function handleTogglePause(){
      togglePause()
      setIsPaused((prev)=> !prev);
    };

    function handlePauseRecordWithTimer(){
      if(isPaused){
        startTimer()
      }else{
        stopTimer()
      };

      handleTogglePause();
    }

  return (
    <div className='screen-recorder'>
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
      <div className="screen-timer">
        <ScreenRecorderTimer seconds={seconds} />
      </div>
    </div>
  );
}
