/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';

const MoodContext = createContext();

export const MoodProvider = ({ children }) => {
    const [mood, setMood] = useState('neutral'); // neutral, frustrated, focused, confused
    const [confidence, setConfidence] = useState(0);

    return (
        <MoodContext.Provider value={{ mood, setMood, confidence, setConfidence }}>
            {children}
        </MoodContext.Provider>
    );
};

export const useMood = () => {
    const context = useContext(MoodContext);
    if (!context) {
        throw new Error('useMood must be used within a MoodProvider');
    }
    return context;
};
