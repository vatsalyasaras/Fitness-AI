import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    weight: "",
    height: "",
    goal: ""
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    const { name, email, password, weight, height, goal } = form;

    if (!name || !email || !password || !weight || !height || !goal) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      await API.post("/auth/register", form);
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account 🚀</h2>

        <div className="form-group">
          <input
            name="name"
            className="auth-input"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            className="auth-input"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            className="auth-input"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <select name="gender" className="auth-input" value={form.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <input
            name="weight"
            className="auth-input"
            placeholder="Weight (kg)"
            value={form.weight}
            onChange={handleChange}
          />

          <input
            name="height"
            className="auth-input"
            placeholder="Height (cm)"
            value={form.height}
            onChange={handleChange}
          />

          <select name="goal" className="auth-input" value={form.goal} onChange={handleChange}>
            <option value="">Select Goal</option>
            <option value="muscle">Muscle Gain</option>
            <option value="fatloss">Fat Loss</option>
            <option value="weight gain">Weight Gain</option>
            <option value="maintenance">Maintenance</option>
          </select>

          <button className="btn auth-btn" onClick={register} disabled={loading}>
            {loading ? "Creating..." : "Register"}
          </button>
        </div>

        <p className="auth-footer">
          Already have an account?{" "}
          <span className="link" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}