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
