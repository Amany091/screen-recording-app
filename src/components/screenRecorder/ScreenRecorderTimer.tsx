
export default function ScreenRecorderTimer({ seconds }:{seconds: number}) {
    const minutes = Math.floor(seconds / 60);
    const secondsRemaining = seconds % 60;
  return (
        <h2>{minutes}:{secondsRemaining}</h2>
  )
}
