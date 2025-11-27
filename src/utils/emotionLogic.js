// Simple heuristic-based emotion detection

export const detectFrustration = (landmarks, cursorSpeed) => {
    // Heuristic: Frowning (eyebrows down) + high cursor speed
    // Landmarks: 107 (left eyebrow), 336 (right eyebrow), 10 (top of forehead)
    // This is a simplified example.

    // Check for furrowed brows (distance between eyebrows and eyes/nose)
    // ... implementation details ...

    // For now, we'll use a placeholder random logic for demonstration if landmarks are present
    if (!landmarks) return 0;

    // Mock logic: if cursor speed is high (> 500px/s) and some face parameter
    if (cursorSpeed > 15) return 0.8;
    return 0.1;
};

export const detectConfusion = (landmarks) => {
    // Heuristic: Head tilt or raised eyebrows
    if (!landmarks) return 0;
    return 0.1;
};

export const detectFocus = (landmarks, cursorStability) => {
    // Heuristic: Steady head, steady cursor
    if (!landmarks) return 0;
    if (cursorStability) return 0.8;
    return 0.2;
};

export const calculateMood = (landmarks, cursorData) => {
    // Returns the dominant mood
    const frustration = detectFrustration(landmarks, cursorData.speed);
    const confusion = detectConfusion(landmarks);
    const focus = detectFocus(landmarks, cursorData.stability);

    if (frustration > 0.6) return { mood: 'frustrated', confidence: frustration };
    if (confusion > 0.6) return { mood: 'confused', confidence: confusion };
    if (focus > 0.6) return { mood: 'focused', confidence: focus };

    return { mood: 'neutral', confidence: 0.5 };
};
