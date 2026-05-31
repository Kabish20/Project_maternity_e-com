import React from 'react';

// Decorative SVG components
export const FlowerDecoration = ({ className = "", size = 60, color = "#E68A5C" }) => (
    <svg
        className={`flower-decoration ${className}`}
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="50" cy="50" r="12" fill={color} />
        <circle cx="50" cy="25" r="15" fill={color} opacity="0.7" />
        <circle cx="75" cy="50" r="15" fill={color} opacity="0.7" />
        <circle cx="50" cy="75" r="15" fill={color} opacity="0.7" />
        <circle cx="25" cy="50" r="15" fill={color} opacity="0.7" />
        <circle cx="65" cy="35" r="12" fill={color} opacity="0.5" />
        <circle cx="65" cy="65" r="12" fill={color} opacity="0.5" />
        <circle cx="35" cy="65" r="12" fill={color} opacity="0.5" />
        <circle cx="35" cy="35" r="12" fill={color} opacity="0.5" />
    </svg>
);

export const StarDecoration = ({ className = "", size = 30, color = "#F6BFA6" }) => (
    <svg
        className={`star-decoration ${className}`}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={color}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" />
    </svg>
);

export const WaveDivider = ({ flip = false, color = "#FCEFE6" }) => (
    <div className={`wave-divider ${flip ? 'transform rotate-180' : ''}`}>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path
                d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                fill={color}
            />
        </svg>
    </div>
);

export const PlusDecoration = ({ className = "", size = 20, color = "#E68A5C" }) => (
    <svg
        className={`star-decoration ${className}`}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12 2V22M2 12H22"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
        />
    </svg>
);
