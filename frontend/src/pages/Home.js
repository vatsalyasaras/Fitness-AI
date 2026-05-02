import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container home">

      {/* HERO */}
      <div className="hero">
        <h1>Fitness AI Planner 💪</h1>
        <p>
          Personalized workout, smart diet plans, and AI-powered fitness coaching — 
          all in one place.
        </p>

        <div className="hero-buttons">
          <button className="btn" onClick={() => navigate("/register")}>
            Get Started
          </button>

          <button className="btn secondary" onClick={() => navigate("/login")}>
            Login
          </button>
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid">

        <div className="card">
          <h3> Smart Workout Plans</h3>
          <p>
            Get customized training routines based on your goal —
            muscle gain, fat loss, or maintenance.
          </p>
        </div>

        <div className="card">
          <h3> Diet Recommendations</h3>
          <p>
            Personalized calorie and meal plans to match your body
            and fitness objectives.
          </p>
        </div>

        <div className="card">
          <h3> Progress Prediction</h3>
          <p>
            Track how your weight, strength, and stamina will improve
            over time.
          </p>
        </div>

        <div className="card">
          <h3> AI Fitness Coach</h3>
          <p>
            Ask questions and get intelligent advice to optimize
            your fitness journey.
          </p>
        </div>

      </div>

    </div>
  );
}