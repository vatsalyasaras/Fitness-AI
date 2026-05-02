import { useEffect, useState } from "react";
import API from "../services/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export default function Progress() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await API.get("/plan/myplans", {
        headers: { Authorization: token }
      });

      const latestPlan = res.data[res.data.length - 1];

      if (latestPlan?.progress) {
        setData(latestPlan.progress.timeline);
        setSummary({
          start: latestPlan.progress.startWeight,
          target: latestPlan.progress.targetWeight
        });
      }

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">

      <h2>Progress Analytics 📊</h2>

      {!data.length && (
        <div className="card">
          <p>No progress data found. Generate a plan first.</p>
        </div>
      )}

      {data.length > 0 && (
        <>
          {/* SUMMARY */}
          <div className="grid">
            <div className="card">
              <h4>Start Weight</h4>
              <p>{summary?.start} kg</p>
            </div>

            <div className="card">
              <h4>Target Weight</h4>
              <p>{summary?.target} kg</p>
            </div>
          </div>

          {/* CHART */}
          <div className="card">
            <h3>12 Week Prediction</h3>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Line type="monotone" dataKey="weight" stroke="#22c55e" />
                <Line type="monotone" dataKey="strength" stroke="#3b82f6" />
                <Line type="monotone" dataKey="stamina" stroke="#f59e0b" />
                <Line type="monotone" dataKey="muscle" stroke="#ef4444" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

    </div>
  );
}