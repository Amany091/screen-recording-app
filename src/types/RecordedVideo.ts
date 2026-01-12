export type RecordedVideos = {
    url: string;
    blob: Blob;
    id: number;
    date: Date;
};

export type savedVideosCardProps = {
  video: RecordedVideos;
  onDownload: (url: string) => void;
  onDelete: (id: number, url: string) => void;
};
