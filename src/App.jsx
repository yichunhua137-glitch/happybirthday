import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const ALLOW_AT_LOCAL = new Date(2026, 1, 4, 0, 0, 0, 0)
const MUSIC_TRACKS = [
  { name: '钢琴高音', src: '/music/钢琴高音.MP3' },
  { name: '小提琴低音', src: '/music/小提琴低音.MP3' },
  { name: '小提琴高音', src: '/music/小提琴高音(1).MP3' },
  { name: '低音伴奏', src: '/music/低音伴奏.MP3' },
    { name: '唱', src: '/music/唱.MP3', caution: 'not recommended', gain: 1.995 }
]

function CountdownModal({ remaining, onClose, onUnlock }) {
  const [forceStep, setForceStep] = useState(0)
  const [yesOffsetIndex, setYesOffsetIndex] = useState(0)
  const [moveClicks, setMoveClicks] = useState(0)
  const [showFinalModal, setShowFinalModal] = useState(false)
  const yesOffsets = [
    { x: 120, y: -20 },
    { x: -120, y: 20 },
    { x: 110, y: 45 },
    { x: -120, y: -40 },
    { x: 80, y: -80 }
  ]
  const maxMoveClicks = 3

  const handleYes = () => {
    if (forceStep < 4) {
      setForceStep((step) => step + 1)
      return
    }
    if (moveClicks >= maxMoveClicks) {
      setShowFinalModal(true)
      return
    }
    setMoveClicks((count) => count + 1)
    setYesOffsetIndex((index) => (index + 1) % yesOffsets.length)
  }

  const actionsClassName = `modal-actions step-${forceStep}`
  const yesLabel = forceStep === 2 ? '否' : '是'
  const noLabel = '否'
  const yesClassName = [
    'modal-button',
    'yes-button'
  ]
    .filter(Boolean)
    .join(' ')

  const yesButton = (
    <button
      className={yesClassName}
      type="button"
      onClick={handleYes}
      style={
        forceStep >= 4
          ? {
              transform: `translate(${yesOffsets[yesOffsetIndex].x}px, ${yesOffsets[yesOffsetIndex].y}px)`
            }
          : undefined
      }
    >
      {yesLabel}
    </button>
  )
  const noButton = (
    <button className="modal-button no-button" type="button" onClick={onClose}>
      {noLabel}
    </button>
  )
  const noButtonWithHints = (
    <div className="no-hint">
      {noButton}
      <div className="hint-layer" aria-hidden="true">
        <img className="hint-img highlight" src="/part 4/highlight.png" alt="" />
        <img className="hint-img arrow from-left" src="/part 4/arrow.png" alt="" />
        <img className="hint-img arrow from-top" src="/part 4/arrow.png" alt="" />
        <img className="hint-img arrow from-right" src="/part 4/arrow 2.png" alt="" />
        <img className="hint-img label" src="/part 4/点这个.png" alt="" />
      </div>
    </div>
  )

  const promptText =
    forceStep === 0 ? '是否强行进入？' : forceStep === 1 ? '真的吗？' : '你确定？'

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        {forceStep === 2 && (
          <button className="modal-button yes-button tiny top-left" type="button" onClick={handleYes}>
            是
          </button>
        )}
        <h2 id="modal-title" className="modal-title">
          还没到时间
        </h2>
        <p className="modal-text">请在 2026年2月4日 00:00 之后再来。</p>
        <p className="countdown">
          倒计时：{remaining.days}天 {remaining.hours}小时 {remaining.minutes}分 {remaining.seconds}秒
        </p>
        <p className="modal-text">{promptText}</p>
        <div className={actionsClassName}>
          {forceStep === 1 ? (
            <>
              {forceStep === 3 ? noButtonWithHints : noButton}
              {yesButton}
            </>
          ) : (
            <>
              {yesButton}
              {forceStep === 3 ? noButtonWithHints : noButton}
            </>
          )}
        </div>
      </div>
      {showFinalModal && (
        <FinalModal
          onClose={() => setShowFinalModal(false)}
          onUnlock={() => {
            setShowFinalModal(false)
            onUnlock()
          }}
        />
      )}
    </div>
  )
}

function FinalModal({ onClose, onUnlock }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (password.trim() === '0204') {
      setError('')
      onUnlock()
      return
    }
    setError('密码不对哦')
  }

  return (
    <div className="modal-backdrop final-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal final-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="final-title"
        onClick={(event) => event.stopPropagation()}
      >
        <img className="final-gif" src="/7b1ffd4f9258d1094df38da79758ccbf6c814d64.gif" alt="" />
        <h2 id="final-title" className="modal-title">
          还是你厉害
        </h2>
        <p className="modal-text">输对密码就让你进吧</p>
        <form className="final-form" onSubmit={handleSubmit}>
          <input
            className="final-input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="你的生日"
            inputMode="numeric"
            autoComplete="off"
          />
          <button className="modal-button" type="submit">
            确认
          </button>
        </form>
        {error && <p className="final-error">{error}</p>}
      </div>
    </div>
  )
}

function SingingGateModal({ onClose, onUnlock }) {
  const [forceStep, setForceStep] = useState(0)
  const [yesOffsetIndex, setYesOffsetIndex] = useState(0)
  const [moveClicks, setMoveClicks] = useState(0)
  const [showFinalModal, setShowFinalModal] = useState(false)
  const yesOffsets = [
    { x: 120, y: -20 },
    { x: -120, y: 20 },
    { x: 110, y: 45 },
    { x: -120, y: -40 },
    { x: 80, y: -80 }
  ]
  const maxMoveClicks = 3

  const handleYes = () => {
    if (forceStep < 4) {
      setForceStep((step) => step + 1)
      return
    }
    if (moveClicks >= maxMoveClicks) {
      setShowFinalModal(true)
      return
    }
    setMoveClicks((count) => count + 1)
    setYesOffsetIndex((index) => (index + 1) % yesOffsets.length)
  }

  const yesLabel = forceStep === 2 ? '否' : '是'
  const noLabel = '否'
  const yesButton = (
    <button
      className="modal-button yes-button"
      type="button"
      onClick={handleYes}
      style={
        forceStep >= 4
          ? {
              transform: `translate(${yesOffsets[yesOffsetIndex].x}px, ${yesOffsets[yesOffsetIndex].y}px)`
            }
          : undefined
      }
    >
      {yesLabel}
    </button>
  )
  const noButton = (
    <button className="modal-button no-button" type="button" onClick={onClose}>
      {noLabel}
    </button>
  )
  const noButtonWithHints = (
    <div className="no-hint">
      {noButton}
      <div className="hint-layer" aria-hidden="true">
        <img className="hint-img highlight" src="/part 4/highlight.png" alt="" />
        <img className="hint-img arrow from-left" src="/part 4/arrow.png" alt="" />
        <img className="hint-img arrow from-top" src="/part 4/arrow.png" alt="" />
        <img className="hint-img arrow from-right" src="/part 4/arrow 2.png" alt="" />
        <img className="hint-img label" src="/part 4/点这个.png" alt="" />
      </div>
    </div>
  )
  const promptText =
    forceStep === 0 ? '是否强行进入？' : forceStep === 1 ? '真的吗？' : '你确定？'

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sing-title"
        onClick={(event) => event.stopPropagation()}
      >
        {forceStep === 2 && (
          <button className="modal-button yes-button tiny top-left" type="button" onClick={handleYes}>
            是
          </button>
        )}
        <h2 id="sing-title" className="modal-title">
          开启“唱”？
        </h2>
        <p className="modal-text">{promptText}</p>
        <div className="modal-actions">
          {forceStep === 1 ? (
            <>
              {forceStep === 3 ? noButtonWithHints : noButton}
              {yesButton}
            </>
          ) : (
            <>
              {yesButton}
              {forceStep === 3 ? noButtonWithHints : noButton}
            </>
          )}
        </div>
      </div>
      {showFinalModal && (
        <FinalModal
          onClose={() => setShowFinalModal(false)}
          onUnlock={() => {
            setShowFinalModal(false)
            onUnlock()
          }}
        />
      )}
    </div>
  )
}

function App() {
  const [entered, setEntered] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [nowTime, setNowTime] = useState(() => new Date())

  useEffect(() => {
    if (!showModal) {
      return
    }
    const timer = setInterval(() => {
      setNowTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [showModal])

  const remaining = useMemo(() => {
    const diff = Math.max(ALLOW_AT_LOCAL.getTime() - nowTime.getTime(), 0)
    const totalSeconds = Math.floor(diff / 1000)
    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor((totalSeconds % 86400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    return { days, hours, minutes, seconds }
  }, [nowTime])

  const handleEnter = () => {
    const now = new Date()
    if (now >= ALLOW_AT_LOCAL) {
      setEntered(true)
      return
    }
    setShowModal(true)
  }

  if (entered) {
    return <MusicPlayer />
  }

  return (
    <>
      <div
        className="cover"
        role="button"
        tabIndex={0}
        onClick={handleEnter}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            handleEnter()
          }
        }}
      >
        <div className="cake" aria-hidden="true">
          <svg viewBox="0 0 200 200" width="160" height="160">
            <defs>
              <linearGradient id="cakeBase" x1="0" x2="1">
                <stop offset="0%" stopColor="#ffd6a5" />
                <stop offset="100%" stopColor="#ff9f9a" />
              </linearGradient>
              <linearGradient id="icing" x1="0" x2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#ffe3f0" />
              </linearGradient>
            </defs>
            <rect x="30" y="90" width="140" height="70" rx="12" fill="url(#cakeBase)" />
            <rect x="30" y="70" width="140" height="30" rx="10" fill="url(#icing)" />
            <circle cx="60" cy="70" r="7" fill="#ff9f9a" />
            <circle cx="100" cy="70" r="7" fill="#ffd6a5" />
            <circle cx="140" cy="70" r="7" fill="#ff9f9a" />
            <rect x="92" y="35" width="16" height="35" rx="6" fill="#ffd166" />
            <path d="M100 20 C92 28, 105 34, 100 44 C112 34, 108 26, 100 20" fill="#ff6b6b" />
          </svg>
        </div>
        <p className="enter-text">点击任意处进入</p>
      </div>
      {showModal && (
        <CountdownModal
          remaining={remaining}
          onClose={() => setShowModal(false)}
          onUnlock={() => setEntered(true)}
        />
      )}
    </>
  )
}

function MusicPlayer() {
  const videoRef = useRef(null)
  const audioRefs = useRef([])
  const [mainEnabled, setMainEnabled] = useState(true)
  const [selected, setSelected] = useState([true, true, true, true, false])
  const [singUnlocked, setSingUnlocked] = useState(false)
  const [showSingWarning, setShowSingWarning] = useState(false)
  const [showSingGate, setShowSingGate] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)

  const tracks = MUSIC_TRACKS
  const singIndex = tracks.findIndex((track) => track.name === '唱')

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.volume = muted ? 0 : volume
      video.muted = muted || !mainEnabled
    }
    audioRefs.current.forEach((audio, index) => {
      if (!audio) {
        return
      }
      const gain = tracks[index]?.gain ?? 1
      const targetVolume = muted ? 0 : Math.min(volume * gain, 1)
      audio.volume = targetVolume
      audio.muted = muted
    })
  }, [volume, muted, mainEnabled])

  useEffect(() => {
    const video = videoRef.current
    audioRefs.current.forEach((audio, index) => {
      if (!audio) {
        return
      }
      const shouldMute = muted || !selected[index]
      audio.muted = shouldMute
      if (!selected[index]) {
        audio.pause()
        return
      }
      if (isPlaying && video && !muted) {
        audio.currentTime = video.currentTime
        audio.play().catch(() => {})
      }
    })
  }, [selected, isPlaying, muted])

  useEffect(() => {
    const video = videoRef.current
    const anySelected = selected.some(Boolean)
    if (!mainEnabled && !anySelected) {
      video?.pause()
      audioRefs.current.forEach((audio) => audio?.pause())
      setIsPlaying(false)
    }
  }, [mainEnabled, selected])

  const syncAndPlay = async () => {
    const video = videoRef.current
    if (!video) {
      return
    }
    video.currentTime = 0
    audioRefs.current.forEach((audio, index) => {
      if (!audio) {
        return
      }
      audio.currentTime = 0
      if (!selected[index]) {
        audio.pause()
      }
    })
    try {
      await video.play()
      await Promise.all(
        audioRefs.current.map((audio, index) => {
          if (!audio || !selected[index]) {
            return Promise.resolve()
          }
          return audio.play()
        })
      )
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }

  const handlePause = () => {
    const video = videoRef.current
    if (video) {
      video.pause()
    }
    audioRefs.current.forEach((audio) => audio?.pause())
    setIsPlaying(false)
  }

  const handleTogglePlay = () => {
    if (isPlaying) {
      handlePause()
      return
    }
    syncAndPlay()
  }

  const handleRestart = () => {
    syncAndPlay()
  }

  const handleToggleTrack = (index) => {
    if (index === singIndex && !singUnlocked && !selected[index]) {
      setShowSingGate(true)
      return
    }
    const nextSelected = !selected[index]
    setSelected((prev) => {
      const next = [...prev]
      next[index] = nextSelected
      return next
    })
    const audio = audioRefs.current[index]
    const video = videoRef.current
    if (!audio || !video) {
      return
    }
    if (isPlaying) {
      if (nextSelected) {
        audio.currentTime = video.currentTime
        audio.play().catch(() => {})
      } else {
        audio.pause()
        audio.currentTime = video.currentTime
      }
    } else if (!nextSelected) {
      audio.pause()
    }
  }

  return (
    <div className="player-page">
      <div className="player-card">
        <h1 className="player-title">生日快乐混音台</h1>
        <p className="player-subtitle">选择要混入的声音，点击播放即可对齐开始。</p>
        <div className="media-row">
          <video
            ref={videoRef}
            className="player-video"
            src={encodeURI('/music/happy birthday.mp4')}
            controls={false}
            playsInline
          />
          {tracks.map((track, index) => (
            <audio
              key={track.name}
              ref={(el) => {
                audioRefs.current[index] = el
              }}
              src={encodeURI(track.src)}
            />
          ))}
        </div>
        <div className="track-list">
          <label className="track-item" key="main-track">
            <input
              type="checkbox"
              checked={mainEnabled}
              onChange={() => setMainEnabled((prev) => !prev)}
            />
            <span>主音调</span>
          </label>
          {tracks.map((track, index) => (
            <label className="track-item" key={track.name}>
              <input
                type="checkbox"
                checked={selected[index]}
                onChange={() => handleToggleTrack(index)}
              />
              <span>{track.name}</span>
              {track.caution && <span className="track-caution">{track.caution}</span>}
            </label>
          ))}
        </div>
        <div className="controls">
          <button className="control-button" type="button" onClick={handleTogglePlay}>
            {isPlaying ? '暂停' : '播放'}
          </button>
          <button className="control-button ghost icon-button" type="button" onClick={handleRestart}>
            <span className="icon" aria-hidden="true">↺</span>
            <span className="sr-only">重播</span>
          </button>
          <button
            className="control-button ghost icon-button"
            type="button"
            onClick={() => setMuted((m) => !m)}
          >
            <span className="icon" aria-hidden="true">{muted ? '🔇' : '🔊'}</span>
            <span className="sr-only">{muted ? '取消静音' : '静音'}</span>
          </button>
          <label className="volume">
            <span>音量</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
            />
          </label>
        </div>
      </div>
      {showSingGate && (
        <SingingGateModal
          onClose={() => setShowSingGate(false)}
          onUnlock={() => {
            setSingUnlocked(true)
            setShowSingGate(false)
            setSelected((prev) => {
              const next = [...prev]
              if (singIndex >= 0) {
                next[singIndex] = true
              }
              return next
            })
            setShowSingWarning(true)
          }}
        />
      )}
      {showSingWarning && (
        <div className="modal-backdrop final-backdrop" role="presentation" onClick={() => setShowSingWarning(false)}>
          <div
            className="modal final-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sing-warning-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="sing-warning-title" className="modal-title">
              注意耳朵
            </h2>
            <p className="modal-text">很难听，音量请调小。</p>
            <button className="modal-button" type="button" onClick={() => setShowSingWarning(false)}>
              我知道了
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
