
type StartButtonProps = {
    onStart?: ()=> void,
    isRecording: boolean
}

export default function StartButton({onStart, isRecording}: StartButtonProps) {
  return (
    <button 
    type="button" 
    className='start'
    onClick={onStart}
    disabled={isRecording}
    >
        Start Recording
    </button>
  )
}
