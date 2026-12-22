import { useEffect, useRef, useState } from "react"
import Logo from './../assets/logo-large.svg'
import Throphy from '../assets/icon-personal-best.svg'
import './Typing.css'

function Navigation({ highscore = 0 }) {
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

function SettingsButton({ label, isActive, onSelect }) {
  return (
    <p
      className="settings-btn"
      onClick={onSelect}
      style={{ color: isActive == false ? "#ffffff" : "#4295de", }}
    >
      {label}
    </p>
  );
}

function TopBar({ wpm = 0, percentage = 100, format }) {

  const difficulties = ["Easy", "Medium", "Hard"];
  const modes = ["Timed(60s)", "Passage"];
  const [difficulty, setDifficulty] = useState("Easy");
  const [mode, setMode] = useState("Timed(60s)");

  const onSelect = (diff, mode, e) => {
    setDifficulty(d => (diff))
    setMode(m => (mode))
  }

  return (
    <>
      <section className="top-bar">
        <div className="stats">
          <p>WPM: <span>{wpm}</span></p>
          <p className="spacer">|</p>
          <p>Accuracy: <span>{percentage}%</span></p>
          <p className="spacer">|</p>
          <p>Time: <span>{format}</span></p>
        </div>
        <div className="settings">
          <div className="flex-button">
            <p>Difficulty: </p>
            {
              difficulties.map((d) => (
                <SettingsButton
                  key={d}
                  label={d}
                  isActive={difficulty === d}
                  onSelect={() => onSelect(d, mode)}>
                </SettingsButton>
              ))
              // Remeber to always use () not {} in arrow functions
            }
          </div>
          <p className="spacer">|</p>
          <div className="flex-button">
            <p>Mode: </p>
            {
              modes.map((m) => (
                <SettingsButton
                  key={m}
                  label={m}
                  isActive={mode === m}
                  onSelect={() => onSelect(difficulty, m)}>
                </SettingsButton>
              ))
              // Remeber to always use () not {} in arrow functions
            }
          </div>
        </div>
      </section>
    </>
  )
}

function TextStuff({ paused }) {
  return (
    <>
      <section className="text-stuff">
        <p className={`typed-text ${paused ? "" : "active"}`}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis
          euismod malesuada. Nullam ac erat ante. Sed vel justo ut sapien
          elementum tristique. Fusce nec tellus sed augue semper porta.
          Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent
          taciti sociosqu ad litora torquent per conubia nostra, per inceptos
          himenaeos. Curabitur sodales ligula in libero. Sed dignissim
          lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam.
          In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique
          sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus
          risus, iaculis vel, suscipit quis, luctus non, massa. Fusce.
        </p>
        {/* don't change the style of React in queryselector  */}
        {
          paused &&
          <section className="overlay">
            <button>Start Typing Test</button>
            <p>Or click the text and start typing</p>
          </section>
        }
      </section>
    </>
  )
}

export default function TypingPage() {
  const [highscore, sethighscore] = useState(0)

  const [wpm, setwpm] = useState(0)
  const [percentage, setpercentage] = useState(100)
  const [timepassed, settimepassed] = useState(0)
  const interval = useRef(null)
  const [paused, setpaused] = useState(false)
  const start = useRef(Date.now())

  const [selected, setselected] = useState(true)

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
      interval.current = setInterval(() => {
        settimepassed(t => (Date.now() - start.current))
      }, 1000)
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

  const setstart = (e) => {
    start.current = Date.now() - timepassed
    setpaused(p => (!paused))
  }

  const format = () => {
    const min = Math.floor(timepassed / (1000 * 60) % 60)
    const sec = Math.floor(timepassed / (1000) % 60)
    return (`${1 - min}:${60 - sec}`)
  }

  return (
    <>
      <Navigation highscore={highscore}></Navigation>
      <main>
        <TopBar wpm={wpm} percentage={percentage} format={format()}></TopBar>
        <hr />
        <TextStuff paused={paused}></TextStuff>
      </main>
    </>
  )
}
