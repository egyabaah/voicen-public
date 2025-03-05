import { useState, useEffect, useRef } from "react";

const useSecondsCounter = (isRunning: boolean) => {
    const [seconds, setSeconds] = useState(0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null); // ✅ Fix type

    useEffect(() => {
        if (isRunning && intervalRef.current === null) { 
            intervalRef.current = setInterval(() => {
                setSeconds((prev) => prev + 1);
                // refToUpdate.current += 1;
            }, 1000);
        }

        return () => {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        };
    }, [isRunning]);

    const reset = () => {
        setSeconds(0);
        if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    return { seconds, reset };
};

export default useSecondsCounter;
