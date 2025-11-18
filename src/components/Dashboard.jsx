import React, { useEffect, useState } from "react";
import { FaListAlt, FaCheckCircle, FaHourglassHalf } from "react-icons/fa";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { Link } from "react-router-dom";
import "../Dashboard.css";
import Navbar from "./Navbar";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
);

export default function Dashboard() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/complaint")
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch(console.error);
  }, []);

  const isResolved = (status) =>
    ["CLOSED"].includes((status || "").toUpperCase());

  const isPending = (status) => ["OPEN"].includes((status || "").toUpperCase());

  const total = complaints.length;
  const resolved = complaints.filter((c) =>
    isResolved(c.complaintStatus)
  ).length;
  const pending = complaints.filter((c) => isPending(c.complaintStatus)).length;

  const groupBy = (array, key) =>
    array.reduce((acc, obj) => {
      const val = obj[key] || "Undefined";
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {});

  const pieStatus = {
    labels: ["Resolved", "Pending", "Other"],
    datasets: [
      {
        data: [resolved, pending, total - resolved - pending],
        backgroundColor: ["#4caf50", "#f44336", "#9e9e9e"],
      },
    ],
  };

  const complaintStatusChart = createBarChartData(
    groupBy(complaints, "complaintStatus"),
    "By Status",
    "#2196f3"
  );
  const typeChart = createBarChartData(
    groupBy(complaints, "complaintType"),
    "By Type",
    "#ff9800"
  );
  const provinceChart = createBarChartData(
    groupBy(complaints, "province"),
    "By Province",
    "#03a9f4"
  );
  const genderChart = createPieChartData(groupBy(complaints, "gender"));

  return (
    <div className="dashboard-dark mt-2">
      <Navbar />

      <div className="d-flex justify-content-between">
        <h1 className="dashboard-title">Complaints Dashboard</h1>
        <div className="dashboard-actions">
          <Link to="/table" className="btn btn-white bg-white border" style={{ color: 'red' }}>
            View Complaints
          </Link>
          <Link to="/" className="btn btn-white bg-white border" style={{ color: 'red' }}>
            Back to Home
          </Link>
        </div>
      </div>

      <section className="stats-container">
        <StatCard
          icon={<FaListAlt />}
          label="Total Complaints"
          value={total}
          color="#2196f3"
        />
        <StatCard
          icon={<FaCheckCircle />}
          label="Resolved"
          value={resolved}
          color="#4caf50"
        />
        <StatCard
          icon={<FaHourglassHalf />}
          label="Pending"
          value={pending}
          color="#f44336"
        />
      </section>

      <section className="charts-container">
        <ChartBox title="Resolved vs Pending">
          <Pie data={pieStatus} />
        </ChartBox>
        <ChartBox title="Complaints by Status">
          <Bar
            data={complaintStatusChart}
            options={{ plugins: { legend: { display: false } } }}
          />
        </ChartBox>
        <ChartBox title="Complaints by Type">
          <Bar
            data={typeChart}
            options={{ plugins: { legend: { display: false } } }}
          />
        </ChartBox>
        <ChartBox title="Complaints by Province">
          <Bar
            data={provinceChart}
            options={{ plugins: { legend: { display: false } } }}
          />
        </ChartBox>
        <ChartBox title="Complaints by Gender">
          <Pie data={genderChart} />
        </ChartBox>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="stat-card" style={{ borderLeft: `6px solid ${color}` }}>
      <div className="icon" style={{ color }}>
        {icon}
      </div>
      <div className="info">
        <p className="label">{label}</p>
        <p className="value">{value}</p>
      </div>
    </div>
  );
}

function ChartBox({ title, children }) {
  return (
    <div className="chart-box">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function createBarChartData(dataObj, label, color = "#2196f3") {
  return {
    labels: Object.keys(dataObj),
    datasets: [
      {
        label,
        data: Object.values(dataObj),
        backgroundColor: color,
        borderRadius: 5,
      },
    ],
  };
}

function createPieChartData(dataObj) {
  const colors = ["#03a9f4", "#e91e63", "#ff9800", "#9e9e9e"];
  return {
    labels: Object.keys(dataObj),
    datasets: [
      {
        data: Object.values(dataObj),
        backgroundColor: colors.slice(0, Object.keys(dataObj).length),
      },
    ],
  };
}
