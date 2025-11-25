import React from 'react'

const InstagramTextLogo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`text-[28px] font-normal ${className}`} style={{ fontFamily: "'Billabong', cursive" }}>
      Instagram
    </div>
  )
}

export default InstagramTextLogo
