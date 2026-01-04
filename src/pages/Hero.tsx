import '../styles/heroStyle.css'
import { NavLink } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <span className="hero-badge">🎥 Screen Recording Made Easy</span>

        <h1 className="hero-title">
          Record Your Screen
          <span> In One Click</span>
        </h1>

        <p className="hero-subtitle">
          Capture your screen, microphone, and system audio directly from your
          browser.
        </p>

        <NavLink to={'/recording'} >
          <button className="hero-btn">Get Started</button>
        </NavLink>
      </div>
    </div>
  );
}
