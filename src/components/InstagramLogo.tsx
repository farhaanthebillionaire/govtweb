import React from 'react'

const InstagramLogo = ({ className = "", size = "default" }: { className?: string, size?: "small" | "default" | "large" }) => {
  const sizeClasses = {
    small: "w-20 h-8",
    default: "w-32 h-12", 
    large: "w-40 h-16"
  }

  return (
    <svg 
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 512 512" 
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="instagram-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#833AB4" />
          <stop offset="50%" stopColor="#FD1D1D" />
          <stop offset="100%" stopColor="#FCB045" />
        </linearGradient>
      </defs>
      
      {/* Background circle */}
      <circle cx="256" cy="256" r="240" fill="url(#instagram-gradient)" />
      
      {/* Inner square */}
      <rect x="80" y="80" width="352" height="352" rx="80" fill="white" />
      
      {/* Inner circle */}
      <circle cx="256" cy="256" r="80" fill="none" stroke="url(#instagram-gradient)" strokeWidth="30" />
      
      {/* Top right circle */}
      <circle cx="360" cy="150" r="25" fill="url(#instagram-gradient)" />
    </svg>
  )
}

export default InstagramLogo
