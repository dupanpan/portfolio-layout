import { useEffect, useRef } from 'react'
import { ArrowUpRight, CloseIcon } from './Icons'

export default function VideoDialog({ video, onClose }) {
  const dialogRef = useRef(null)
  const videoRef = useRef(null)

  const stopVideo = () => {
    const player = videoRef.current
    if (!player) return
    player.pause()
    player.currentTime = 0
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (video && !dialog.open) {
      dialog.showModal()
    }
  }, [video])

  const closeDialog = () => {
    stopVideo()
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={video ? 'video-dialog-title' : undefined}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) closeDialog()
      }}
      className="video-dialog m-auto max-h-[calc(100vh-32px)] w-[min(960px,calc(100%-32px))] overflow-y-auto rounded-[20px] border border-line bg-canvas p-4 text-ink md:p-5"
    >
      {video ? (
        <div>
          <div className="flex items-center justify-between gap-4 pb-4">
            <h2
              id="video-dialog-title"
              className="text-[20px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink"
            >
              {video.title}
            </h2>
            <button
              type="button"
              onClick={closeDialog}
              aria-label="关闭视频"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-subtle"
            >
              <CloseIcon />
            </button>
          </div>

          <video
            key={video.src}
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            className="max-h-[70vh] w-full rounded-[14px] bg-ink object-contain"
          >
            <source src={video.src} type="video/mp4" />
            你的浏览器不支持播放此视频。
          </video>

          {video.externalUrl ? (
            <div className="mt-4 flex justify-end">
              <a
                href={video.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-lift inline-flex h-11 items-center gap-1.5 rounded-full bg-button px-5 text-[13px] font-semibold leading-[1.2] text-white"
              >
                在飞书打开
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  )
}
