import { useRef } from "react";

const useScreenRecorder = ()=>{
    const mediaStreammRef = useRef<MediaStream>(null)
    const mediaRecorderRef = useRef<MediaRecorder>(null);
    const recorderChunksRef = useRef<Blob[]>([]);

    const startRecording = async ()=>{
        recorderChunksRef.current = []
        try {
            const screenStream = await navigator.mediaDevices.getDisplayMedia({ // Request screen capture
                video: true,
                audio: true
            });
            const audioStream = await navigator.mediaDevices.getUserMedia({audio: true}); // Get system audio
            const combinedStream = new MediaStream([...screenStream.getVideoTracks(), ...audioStream.getAudioTracks()]); // Combine video and audio tracks
            mediaStreammRef.current = combinedStream;

            const mimeType = MediaRecorder.isTypeSupported("video/webm; codecs=vp9") ? "video/webm; codecs=vp9" : "video/webm";
            const deviceRecorder = new MediaRecorder(combinedStream, {mimeType});
            mediaRecorderRef.current = deviceRecorder;    
            deviceRecorder.ondataavailable = (event)=>{ // Collect recorded data chunks
                if(event.data && event.data.size > 0){
                    recorderChunksRef.current.push(event.data);
                }
            }
            deviceRecorder.start();
        } catch (error) {
            return new Error("Error starting screen recording: " + error);
        }
    };

    const stopRecording = ()=>{
        const recorder = mediaRecorderRef.current
        if(!recorder) return;
        recorder.onstop = ()=>{
            const blob = new Blob(recorderChunksRef.current, {type: recorder.mimeType}); // Combine chunks into a single Blob
            const url = URL.createObjectURL(blob);
            downloadVideo(url)
            URL.revokeObjectURL(url); // Clean up the URL object
            mediaStreammRef.current?.getTracks().forEach((track)=> track.stop());
        };
        recorder.stop();
    };

    function downloadVideo(url: string){
      const recorder = mediaStreammRef.current;
      if (!recorder) return;
      const fileName = window.prompt("File name", `screen-recording-${mediaStreammRef.current?.id}`);
      const a = document.createElement('a');
      a.download = `${fileName}.webm`;
      a.href = url;
      a.click();
    }

    const togglePause = () => {
        const recorder = mediaRecorderRef.current;
        if (!recorder) return;
      if (recorder.state === "paused") {
        recorder?.resume();
      } else {
        recorder?.pause();
      }
    };

    return {
        startRecording,
        stopRecording,
        togglePause,
    }
};

export default useScreenRecorder;
