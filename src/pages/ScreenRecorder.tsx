import '../styles/recordingStyle.css'
import useRecorderTimer from '../hooks/useRecorderTimer';
import ScreenRecorderTimer from "../components/screenRecorder/ScreenRecorderTimer";
import ScreenRecorderButtons from '../components/screenRecorder/buttons/ScreenRecorderButtons';
import SavedVideos from '../components/screenRecorder/savedVideos/SavedVideos';
import useScreenRecorder from '../hooks/useScreenRecorder';

export default function ScreenRecorder() {
  const timer = useRecorderTimer();
  const record = useScreenRecorder()

  return (
    <div className='screen-recorder'>
      <ScreenRecorderButtons
       timer={timer}
       record={record}
       />
      <div className="screen-timer">
        <ScreenRecorderTimer seconds={timer.seconds} />
      </div>
      <div className='recorded-videos' >
        <SavedVideos videos={{recorded: record.savedVideos, onDownload: record.downloadVideo, onDelete: record.deleteVideo}} />
      </div>
    </div>
  );
}
