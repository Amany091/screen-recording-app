import useScreenRecorder from '../../../hooks/useScreenRecorder'
import SavedVideosCard from './SavedVideosCard'

type SavedVideosProps = {
    videos: {
        recorded: ReturnType<typeof useScreenRecorder>['savedVideos'],
        onDownload: ReturnType<typeof useScreenRecorder>['downloadVideo'],
        onDelete: ReturnType<typeof useScreenRecorder>['deleteVideo'],
    }
}

export default function SavedVideos({videos}: SavedVideosProps) {
  return (
    <div id='saved-videos'>
      <h3>Your Videos</h3>
      <span className='recorded-badge'>{videos.recorded.length} videos recorded</span>
      <div className='videos-list'>
        {videos.recorded.length === 0 ? (
          <p>No recorded videos yet.</p>
        ) : (
          videos.recorded.map((video) => (
            <SavedVideosCard 
            key={video.id}
            video={video} 
            onDownload={videos.onDownload} 
            onDelete={videos.onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}
