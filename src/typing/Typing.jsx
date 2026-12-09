import { useEffect, useRef, useState } from "react"
import Logo from './../assets/logo-large.svg'
import Throphy from '../assets/icon-personal-best.svg'
import './Typing.css'

function Navigation() {
  const [highscore, sethighscore] = useState(0)
  return (
    <>
      <header>
        <img src={Logo} />
        <div className="personal">
          <img src={Throphy} />
          <p>Personal Best: <span>{highscore}WPM</span></p>
        </div>
      </header>
    </>
  )
}

function Main() {
  const [wpm, setwpm] = useState(0)
  const [percentage, setpercentage] = useState(100)
  const [timepassed, settimepassed] = useState(0)
  const interval = useRef(null)
  const [paused, setpaused] = useState(true)
  const start = useRef(0)

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      console.log('Escape key was pressed!');
      console.log(paused)
      setpaused(p => (!paused))
      // Add your logic here (e.g., close modal, reset test)
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);

    if (!paused) {
      start.current = Date.now() - timepassed
      interval.current = setInterval(() => {
        settimepassed(t => (Date.now() - start.current))
      }, 10)
      // Attach the event listener
    }
    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval.current)
      // This is important cause the eventlistner will be kept added which will cause 
      // issues to the page
    };
  }, [paused])

  const format = () => {
    const min = Math.floor(timepassed / (1000 * 60) % 60)
    const sec = Math.floor(timepassed / (1000) % 60)
    return (`${1 - min}:${60 - sec}`)
  }

  return (
    <>
      <main>
        <section className="top-bar">
          <div className="stats">
            <p>WPM: <span>{wpm}</span></p>
            <p className="spacer">|</p>
            <p>Accuracy: <span>{percentage}%</span></p>
            <p className="spacer">|</p>
            <p>Time: <span>{format()}</span></p>
          </div>
          <div className="settings">
            <div className="flex-button">
              <p>Difficulty: </p>
              <p className="settings-btn">Easy</p>
              <p className="settings-btn">Medium</p>
              <p className="settings-btn">Hard</p>
            </div>
            <p className="spacer">|</p>
            <div className="flex-button">
              <p>Mode: </p>
              <p className="settings-btn">Timed(60s)</p>
              <p className="settings-btn">Passage</p>
            </div>
          </div>
        </section>
        <hr />
      </main>
    </>
  )
}

export default function TypingPage() {
  return (
    <>
      <Navigation></Navigation>
      <Main></Main>
    </>
  )
}
