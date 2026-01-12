import type { savedVideosCardProps } from '../../../types/RecordedVideo';

export default function SavedVideosCard({video, onDownload, onDelete}: savedVideosCardProps) {
  return (
    <div className="saved-videos-card">
      <div className="video-item">
        <video src={video.url} playsInline muted={false} controls></video>
        <div className='video-item-details'>
          <p>Recorded on: {video.date.toLocaleString()}</p>
          <div className="saved-videos-card-buttons">
            <button type="button" className="download">
              <a download={video.url} onClick={() => onDownload(video.url)}>
                Download
              </a>
            </button>
            <button
              type="button"
              className="delete"
              onClick={() => onDelete(video.id, video.url)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
