import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>Learn From The Best, Anytime & Anywhere</h1>
        
        <div className="hero-buttons">
          <Link to="/courses" className="cta-primary">Explore Courses</Link>
          <Link to="/register" className="cta-secondary">Get Started</Link>
        </div>
      </div>
      <div className="hero-features">
        <div className="feature-card"><h3> 15+ Courses</h3><p>Tech, Business & Arts</p></div>
        <div className="feature-card"><h3> Expert Mentors</h3><p>Industry Professionals</p></div>
        <div className="feature-card"><h3> Certificates</h3><p>Verified Credentials</p></div>
      </div>
    </div>
  );
}

export default Home;