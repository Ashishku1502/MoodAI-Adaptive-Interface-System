import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import * as tf from '@tensorflow/tfjs';
import * as faceLandmarksDetection from '@tensorflow-models/face-landmarks-detection';
import { useMood } from '../context/MoodContext';
import { calculateMood } from '../utils/emotionLogic';
import { clsx } from 'clsx';

const MoodDetector = () => {
    const webcamRef = useRef(null);
    const { mood, setMood, setConfidence } = useMood();
    const [model, setModel] = useState(null);
    const [isMinimized, setIsMinimized] = useState(false);
    const cursorData = useRef({ speed: 0, stability: true, lastPos: { x: 0, y: 0 }, lastTime: 0 });

    useEffect(() => {
        cursorData.current.lastTime = Date.now();
    }, []);

    // Load MediaPipe FaceMesh model
    useEffect(() => {
        const loadModel = async () => {
            await tf.ready();
            const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;
            const detectorConfig = {
                runtime: 'tfjs', // Use tfjs runtime since we have @tensorflow/tfjs-backend-webgl
                refineLandmarks: true,
            };
            const loadedModel = await faceLandmarksDetection.createDetector(model, detectorConfig);
            setModel(loadedModel);
            console.log('FaceMesh model loaded');
        };
        loadModel();
    }, []);

    // Track cursor dynamics
    useEffect(() => {
        const handleMouseMove = (e) => {
            const now = Date.now();
            const dt = now - cursorData.current.lastTime;
            if (dt > 50) {
                const dx = e.clientX - cursorData.current.lastPos.x;
                const dy = e.clientY - cursorData.current.lastPos.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const speed = dist / dt * 1000; // px per second

                cursorData.current.speed = speed;
                cursorData.current.stability = speed < 100;
                cursorData.current.lastPos = { x: e.clientX, y: e.clientY };
                cursorData.current.lastTime = now;
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Detection Loop
    useEffect(() => {
        let animationId;

        const detect = async () => {
            if (
                typeof webcamRef.current !== "undefined" &&
                webcamRef.current !== null &&
                webcamRef.current.video.readyState === 4 &&
                model
            ) {
                const video = webcamRef.current.video;
                const videoWidth = video.videoWidth;
                const videoHeight = video.videoHeight;

                webcamRef.current.video.width = videoWidth;
                webcamRef.current.video.height = videoHeight;

                const predictions = await model.estimateFaces({ input: video });

                if (predictions.length > 0) {
                    const landmarks = predictions[0].scaledMesh;
                    const result = calculateMood(landmarks, cursorData.current);
                    setMood(result.mood);
                    setConfidence(result.confidence);
                }
            }
            animationId = requestAnimationFrame(detect);
        };

        if (model) {
            detect();
        }

        return () => cancelAnimationFrame(animationId);
    }, [model, setMood, setConfidence]);

    const borderColors = {
        neutral: "border-slate-500/30 shadow-slate-500/10",
        frustrated: "border-red-500/50 shadow-red-500/20",
        focused: "border-indigo-500/50 shadow-indigo-500/20",
        confused: "border-purple-500/50 shadow-purple-500/20",
    };

    return (
        <div className={clsx(
            "fixed bottom-6 right-6 z-50 transition-all duration-500 ease-out",
            isMinimized ? "w-12 h-12" : "w-48 h-36"
        )}>
            <div className={clsx(
                "relative w-full h-full rounded-2xl overflow-hidden border-2 backdrop-blur-md bg-black/40 shadow-2xl transition-all duration-500",
                borderColors[mood] || borderColors.neutral
            )}>
                {/* Header / Controls */}
                <div className="absolute top-0 left-0 w-full p-2 flex justify-between items-start z-10 opacity-0 hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => setIsMinimized(!isMinimized)}
                        className="p-1 rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/70 transition-colors"
                    >
                        {isMinimized ? '↗' : '↘'}
                    </button>
                </div>

                {/* Webcam Feed */}
                <Webcam
                    ref={webcamRef}
                    audio={false}
                    className={clsx(
                        "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
                        isMinimized ? "opacity-0" : "opacity-60"
                    )}
                    mirrored
                />

                {/* Status Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className={clsx(
                            "w-2 h-2 rounded-full animate-pulse",
                            model ? "bg-emerald-500" : "bg-yellow-500"
                        )} />
                        {!isMinimized && (
                            <span className="text-[10px] font-medium text-white/80 uppercase tracking-wider">
                                {model ? "Monitoring" : "Loading..."}
                            </span>
                        )}
                    </div>
                </div>

                {/* Minimized State Icon */}
                {isMinimized && (
                    <div className="absolute inset-0 flex items-center justify-center text-xl">
                        📷
                    </div>
                )}
            </div>
        </div>
    );
};

export default MoodDetector;
