import './Title.css'

/**
 * Title — the resting wordmark, pinned bottom-left. (The opening "Sound"
 * gesture has been removed; the page shows its resting state immediately.)
 */
export default function Title() {
  return (
    <h1 className="title" aria-label="Studio Orpiment Sound">
      <span className="title__rotor" aria-hidden="true">
        Studio 0rpiment Sound
      </span>
    </h1>
  )
}
