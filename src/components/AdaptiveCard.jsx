import React from 'react';
import { useMood } from '../context/MoodContext';
import { twMerge } from 'tailwind-merge';

const AdaptiveCard = ({ title, children, className, delay = "0ms" }) => {
    const { mood } = useMood();

    const baseStyles = "bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl p-6 rounded-2xl transition-all duration-500 ease-out animate-[slideUp_0.5s_ease-out_forwards] hover:shadow-2xl hover:bg-white/15 border-white/10";

    const moodStyles = {
        neutral: "",
        frustrated: "hover:border-red-400/30",
        focused: "bg-black/40 border-white/5 backdrop-blur-xl",
        confused: "border-purple-400/30",
    };

    const titleStyles = {
        neutral: "text-xl font-semibold mb-4 text-white/90",
        frustrated: "text-2xl font-medium mb-6 text-red-100",
        focused: "text-lg font-medium mb-3 text-indigo-200/80",
        confused: "text-xl font-bold mb-4 text-purple-100",
    };

    return (
        <div
            className={twMerge(baseStyles, moodStyles[mood], className)}
            style={{ animationDelay: delay }}
        >
            <h3 className={titleStyles[mood] || titleStyles.neutral}>{title}</h3>
            <div className="text-sm md:text-base text-white/70 font-light leading-relaxed">
                {children}
            </div>
            {mood === 'confused' && (
                <div className="mt-6 p-3 bg-purple-500/20 border border-purple-500/30 rounded-lg text-sm text-purple-200 animate-pulse flex items-center gap-2">
                    <span className="text-lg">💡</span>
                    <span>Hover over items for more details.</span>
                </div>
            )}
        </div>
    );
};

export default AdaptiveCard;
