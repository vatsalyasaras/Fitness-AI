import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [plans, setPlans] = useState([]);
  const [aiReply, setAiReply] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!token) navigate("/");
  }, []);

  const generatePlan = async () => {
    try {
      const res = await API.post(
        "/plan/generate",
        {
          goal: user.goal,
          weight: user.weight,
          height: user.height
        },
        {
          headers: { Authorization: token }
        }
      );

      setData(res.data);
      setAiReply("");
    } catch (err) {
      console.log(err);
    }
  };

  const fetchPlans = async () => {
    try {
      const res = await API.get("/plan/myplans", {
        headers: { Authorization: token }
      });
      setPlans(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const askAI = async () => {
    try {
      setLoadingAI(true);

      const res = await API.post("/chat", {
        message: `
User goal: ${user.goal}
Weight: ${user.weight}
Height: ${user.height}

Workout Plan: ${JSON.stringify(data?.workout)}
Diet Plan: ${JSON.stringify(data?.diet)}

Give improvements and tips.
        `
      });

      setAiReply(res.data.reply);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="container">

      <h2>Welcome, {user?.name} 👋</h2>

      {/* ACTION BUTTONS */}
      <div className="actions">
        <button className="btn" onClick={generatePlan}>
          Generate Plan
        </button>

        <button className="btn secondary" onClick={fetchPlans}>
          View My Plans
        </button>
      </div>

      {/* NEW PLAN */}
      {data && (
        <div className="card">

          <h3>📅 Your Fitness Plan</h3>

          <div className="grid">

            {/* Workout */}
            <div className="card inner-card">
              <h4>💪 Workout</h4>
              {data.workout.days.map((d, i) => (
                <p key={i}>
                  <strong>{d.day}:</strong> {d.focus}
                </p>
              ))}
            </div>

            {/* Diet */}
            <div className="card inner-card">
              <h4>🍽️ Diet</h4>
              <p><strong>BMI:</strong> {data.diet.bmi}</p>
              <p><strong>Calories:</strong> {data.diet.calories}</p>

              {data.diet.meals.map((meal, i) => (
                <p key={i}>• {meal}</p>
              ))}
            </div>

          </div>

          {/* AI SECTION */}
          <div className="ai-section">
            <button className="btn" onClick={askAI}>
              🤖 Get AI Suggestions
            </button>

            {loadingAI && <p>AI is thinking...</p>}

            {aiReply && (
              <div className="ai-box">
                <h4>AI Coach Advice</h4>
                {aiReply.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* SAVED PLANS */}
      {plans.length > 0 && (
        <div className="card">
          <h3>📂 Saved Plans</h3>

          {plans.map((p, i) => (
            <div key={i} className="saved-plan">
              <p><strong>Plan {i + 1}</strong></p>
              <p>Calories: {p.diet.calories}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}