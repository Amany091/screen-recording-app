import { useRef, useState } from "react";

const useRecorderTimer = ()=>{
    const [seconds, setSeconds] = useState<number>(0);
    const timerRef = useRef<any>(null);

    const startTimer = ()=>{
        if(timerRef.current) return;
        timerRef.current = setInterval(() => {
            setSeconds((prev)=> prev+1);
        }, 1000);
    };

    const stopTimer = ()=>{
        if(timerRef.current){
            clearInterval(timerRef.current)
            timerRef.current = null;
        }
    };

    const resetTimer = ()=>{
        stopTimer();
        setSeconds(0)
    }

    return {
        startTimer,
        stopTimer,
        resetTimer,
        seconds
    }
}

export default useRecorderTimer;