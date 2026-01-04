
type StopButtonProps = {
    onStop?: ()=> void,
    isRecording: boolean
}

export default function StopButton({onStop, isRecording}: StopButtonProps) {
  return (
    <button 
    className={`stop ${isRecording ? 'active' : 'inactive'}`}
    type='button'
    disabled={!isRecording}
    onClick={onStop}
    >
        Stop Recording
    </button>
  )
}
