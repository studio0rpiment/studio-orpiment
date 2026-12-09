import { useState } from 'react'
import './SlideVideo.css'

type Props = { src: string; poster?: string }

/**
 * A muted, looping capture of a project, laid over its still while its slide
 * is up. The still stays underneath; the video fades in once it can play.
 * It is decoration for the slide, so it is hidden from assistive technology:
 * the still's alt text describes the project.
 */
export default function SlideVideo({ src, poster }: Props) {
  const [ready, setReady] = useState(false)
  return (
    <video
      className={`slide-video ${ready ? 'is-ready' : ''}`}
      src={src}
      poster={poster}
      muted
      loop
      autoPlay
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onCanPlay={() => setReady(true)}
    />
  )
}
