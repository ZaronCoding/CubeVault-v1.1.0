import { useRef, useState } from 'react'
import './App.css'
import 'cubing/twisty'

function Metronome({ onExit, scramble, onNextScramble }) {
  const audioCtx = useRef(null)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)
  const [bpm, setBpm] = useState(60)

  const playTick = () => {
    if (!audioCtx.current) {
      audioCtx.current = new (window.AudioContext || window.webkitAudioContext)()
    }

    const ctx = audioCtx.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.frequency.value = 2000
    osc.type = 'sine'
    gain.gain.value = 0.2

    osc.start()
    
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02)
    osc.stop(ctx.currentTime + 0.02)

    const dot = document.getElementById('dot')
    dot.classList.add('on')
    setTimeout(() => dot.classList.remove('on'), 120)
  }

  const start = (bpm) => {
    stop()
  
    const parsedBpm = Number(bpm)
    if (!Number.isFinite(parsedBpm) || parsedBpm < 30 || parsedBpm > 230) {
      return 60
    }
  
    setIsRunning(true)
    const ms = 60000 / parsedBpm
    playTick()
    intervalRef.current = setInterval(playTick, ms)
  }

  const stop = () => {
    setIsRunning(false)
    clearInterval(intervalRef.current)
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateRows: 'auto 1fr auto',
      height: '100dvh',
      minHeight: '100dvh'
    }}>
      <div style={{
        backgroundColor: '#111111',
        boxShadow: '0 0 20px #666666',
        height: '7dvh',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: '12px'
      }}>
        <p onClick={() => {
          stop()
          onExit()
        }} style={{
          margin: 0,
          width: '32px',
          height: '32px',
          display: 'grid',
          placeItems: 'center',
          backgroundColor: '#222222',
          border: 'solid 1px #444444',
          borderRadius: '50%',
          boxShadow: '0 0 10px #000000',
          fontSize: '18px',
          fontWeight: 'bold',
          color: '#ffffff',
          userSelect: 'none',
          touchAction: 'manipulation'
        }}>{"<"}</p>
      </div>
      <div style={{
        minHeight: 0,
        display: 'grid',
        alignContent: 'center'
      }}>
        <div id='dot'></div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr 1fr'
        }}>
          <div></div>
          <p style={{
            width: '50px',
            height: '20px',
            alignSelf: 'center',
            justifySelf: 'center',
            backgroundColor: '#00FF00',
            border: 'solid 2px #00CC00',
            borderRadius: '5px',
            textAlign: 'center',
            boxShadow: '0 0 10px #00CC00',
            margin: 0,
            userSelect: 'none',
            touchAction: 'manipulation'
          }} onClick={() => start(bpm)}>Start</p>
          <p style={{
            width: '50px',
            height: '20px',
            alignSelf: 'center',
            justifySelf: 'center',
            backgroundColor: '#FF0000',
            border: 'solid 2px #CC0000',
            borderRadius: '5px',
            textAlign: 'center',
            boxShadow: '0 0 10px #CC0000',
            margin: 0,
            userSelect: 'none',
            touchAction: 'manipulation'
          }} onClick={stop}>Stop</p>
          <div></div>
        </div>
        <div style={{
          display: 'grid',
          justifyItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <input
              className='dropdown'
              style={{
                height: '30px',
                width: '80px',
                textAlign: 'center',
                margin: '10px auto',
                display: 'block',
                backgroundColor: '#222222',
                color: '#ffffff',
                border: 'solid 1px #444444',
                borderRadius: '8px',
                fontSize: '16px',
                outline: 'none'
              }}
              type='text'
              required
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
            />
            <p style={{
              textAlign: 'center',
              textShadow: '0 0 20px #666666',
              maxWidth: '260px',
              margin: 0
            }}>Turn once every beat to train reducing pauses and looking ahead.</p>
          </div>
        </div>
      </div>
      <div style={{
        backgroundColor: '#111111',
        boxShadow: '0 0 20px #666666',
        display: 'grid',
        gridTemplateRows: 'auto auto auto',
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        height: '40dvh'
      }}>
        <p style={{
          textAlign: 'center',
          textShadow: '0 0 20px #666666',
          maxWidth: '200px',
          height: '10dvh'
        }}>{scramble}</p>
        <p style={{
          height: '20px',
          alignSelf: 'center',
          justifySelf: 'center',
          backgroundColor: '#0000FF',
          border: 'solid 2px #0000CC',
          borderRadius: '5px',
          textAlign: 'center',
          boxShadow: '0 0 10px #0000CC',
          margin: 0,
          userSelect: 'none',
          touchAction: 'manipulation'
        }} onClick={onNextScramble}>Next Scramble</p>
        <twisty-player style={{ width: '30dvw', height: '13dvh', margin: 0, justifySelf: 'center' }} experimental-setup-alg={scramble} control-panel='none' puzzle='3x3x3' background='#111111' visualization='3D'></twisty-player>
      </div>
    </div>
  )
}

export default Metronome
