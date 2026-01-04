
type PauseButtonProps = {
    onTogglePause?: ()=> void,
    isRecording?: boolean,
    isPaused: boolean
}

export default function PauseButton({onTogglePause, isRecording, isPaused}: PauseButtonProps) {
  return (
    <button 
    type="button"
    className='pause'
    onClick={onTogglePause}
    disabled={!isRecording}
    >
        {isPaused ? "Resume Recording" : "Pause Recording"}
    </button>
  )
}
