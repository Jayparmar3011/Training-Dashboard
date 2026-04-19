import React, { useMemo } from "react";
import "../dashBoardContainer/dashBoard.scss";

import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import {
  calculateSessionLoads,
  calculateDailyLoads,
  calculateWeeklyTotal,
  calculateTypeLoads,
  sessions,
} from "../../utils/loadUtils";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
);



const TrainingDashboard = () => {
  const { sessionLoads, dailyLoads, weeklyTotal, typeLoads } = useMemo(() => {
    const sessionLoads = calculateSessionLoads(sessions);
    const dailyLoads = calculateDailyLoads(sessionLoads);
    const weeklyTotal = calculateWeeklyTotal(sessionLoads);
    const typeLoads = calculateTypeLoads(sessionLoads);

    return { sessionLoads, dailyLoads, weeklyTotal, typeLoads };
  }, []);

  const barData = {
    labels: dailyLoads.map((d) => d.date),
    datasets: [
      {
        label: "Daily Load",
        data: dailyLoads.map((d) => d.load),
        backgroundColor: [
          "#4CAF50",
          "#2196F3",
          "#FF9800",
          "#9C27B0",
          "#E91E63",
          "#00BCD4",
          "#FFC107",
        ],
        borderRadius: 6,
      },
    ],
  };

  const pieData = {
    labels: Object.keys(typeLoads),
    datasets: [
      {
        data: Object.values(typeLoads),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4CAF50",
          "#9C27B0",
        ],
        borderWidth: 1,
        radius: "80%",
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#2c3e50",
          font: {
            size: 12,
          },
        },
      },
    },
  };
  return (
    <div className="dashboard-container">

      <section id="summary" className="dashboard-summary">
        <div className="card summary-card">
          <div>
            <h2>Total Weekly Load</h2>
          </div>
          <p className="total-load">{weeklyTotal}</p>
        </div>
      </section>

      <section id="charts" className="dashboard-charts grid">
        <div className="card chart-card">
          <h3>Daily Load Trend</h3>
          <div className="chart-container">
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>

        <div className="card chart-card">
          <h3>Load by Training Type</h3>
          <div className="chart-container pie">
            <Pie data={pieData} options={chartOptions} />
          </div>
        </div>
      </section>

      <section id="table" className="dashboard-table">
        <div className="card">
          <h3>Session Details</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Duration</th>
                <th>RPE</th>
                <th>Load</th>
              </tr>
            </thead>
            <tbody>
              {sessionLoads.map((s, i) => (
                <tr key={i}>
                  <td>{s.date}</td>
                  <td>{s.type}</td>
                  <td>{s.duration}</td>
                  <td>{s.rpe}</td>
                  <td>{s.load}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="daily" className="dashboard-daily">
        <div className="card">
          <h3>Daily Loads</h3>
          <div className="daily-grid">
            {dailyLoads.map((d, i) => (
              <div className="daily-item" key={i}>
                <p className="date">{d.date}</p>
                <p className="load">{d.load}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrainingDashboard;
