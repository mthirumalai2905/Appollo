import { useEffect, useRef } from 'react'

export default function BackgroundVideo({ src, poster, className }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let visible = true

    const sync = () => {
      if (motion.matches || !visible) video.pause()
      else video.play().catch(() => {})
    }
    // Off screen it stops, so the rest of the page has the machine to itself.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })

    observer.observe(video)
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', sync)
    }
  }, [src])

  return (
    <video
      ref={ref}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
