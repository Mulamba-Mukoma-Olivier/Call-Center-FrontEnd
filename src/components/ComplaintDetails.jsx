import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaArrowLeft, FaUser } from "react-icons/fa";

export default function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://192.168.1.103:8080/api/complaint/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Complaint not found");
        return res.json();
      })
      .then((data) => {
        setComplaint(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="alert alert-danger mt-5 text-center">{error}</div>;
  if (!complaint) return <p className="text-center mt-5">Complaint not found</p>;

  return (
    <div className="container my-4" style={{ maxWidth: 700 }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-uppercase text-primary mb-0 text-white">Complaint Sheet</h3>
        <Link to="/table" className="btn btn-outline-secondary btn-sm bg bg-white text-danger">
          <FaArrowLeft className="me-1" />
          Back
        </Link>
      </div>

      <div
        className="card p-3 shadow-sm rounded-3 border-0 bg-white"
        style={{ fontSize: "0.9rem" }}
      >
        <div className="d-flex align-items-center mb-3">
          <FaUser size={40} className="text-secondary me-3" />
          <div>
            <h5 className="mb-0">{complaint.firstName || "Unknown"}</h5>
            <small className="text-muted">
              {complaint.gender === "F" ? "Female" : "Male"} • {complaint.msisdn}
            </small>
          </div>
          <span
            className={`badge ms-auto px-2 py-1 ${
              ["RESOLVED", "CLOSED"].includes(
                complaint.complaintStatus?.toUpperCase()
              )
                ? "bg-success"
                : "bg-warning text-dark"
            }`}
            style={{ fontSize: "0.75rem", height: "fit-content" }}
          >
            {complaint.complaintStatus || "Pending"}
          </span>
        </div>

        <div className="row g-2">
          <Info label="Type" value={complaint.complaintType} />
          <Info label="Province" value={complaint.province} />
          <Info label="Town" value={complaint.town} />
          <Info label="Municipality" value={complaint.municipality} />
          <Info label="Submitted" value={complaint.submissionDate || "N/A"} />

          <div className="col-12">
            <label className="fw-semibold">Context</label>
            <div
              className="border rounded px-2 py-1 bg-light"
              style={{
                maxHeight: 80,
                overflowY: "auto",
                fontSize: "0.85rem",
                lineHeight: 1.3,
              }}
            >
              {complaint.content || "No context provided."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="col-6">
      <p className="mb-1">
        <strong>{label}:</strong> {value || "N/A"}
      </p>
    </div>
  );
}
