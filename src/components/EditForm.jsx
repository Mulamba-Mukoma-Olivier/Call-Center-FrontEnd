import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "../App.css";

const EditForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    msisdn: "",
    firstName: "",
    lastName: "",
    gender: "",
    province: "",
    town: "",
    municipality: "",
    content: "",
    complaintType: "",
    complaintStatus: "",
    submissionDate: "",
  });

  useEffect(() => {
    if (isEditMode) {
      fetch(`http://192.168.1.103:8080/api/complaint/${id}`)
        .then(res => res.json())
        .then(data => setFormData({ ...data }))
        .catch(err => console.error("Fetch err:", err));
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const url = isEditMode
      ? `http://192.168.1.103:8080/api/complaint/${id}`
      : `http://192.168.1.103:8080/api/complaint`;

    const method = isEditMode ? "PUT" : "POST";

    const payload = {
      ...formData,
      submissionDate: isEditMode
        ? formData.submissionDate
        : new Date().toISOString().split("T")[0],
    };

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(res => {
        if (res.ok) {
          alert(isEditMode ? "Updated!" : "Created!");
          navigate("/");
        } else {
          throw new Error("Network response not OK");
        }
      })
      .catch(err => console.error("Submit err:", err));
  };

  return (
    <div className="container mt-2 text-start">
      <Navbar />
      <h1>{isEditMode ? "Edit Complaint" : "New Complaint"}</h1>
      <hr />
      <form onSubmit={handleSubmit}>
        <div className="row text-start">
          <div className="col-lg-6">
            {["msisdn", "firstName", "lastName"].map(field => (
              <div className="mb-3" key={field}>
                <label htmlFor={field} className="form-label">
                  {field === "msisdn" ? "MSISDN" : field === "firstName" ? "First Name" : "Last Name"}
                </label>
                <input
                  type="text"
                  className="form-control"
                  id={field}
                  value={formData[field] || ""}
                  onChange={handleChange}
                />
              </div>
            ))}

            <div className="mb-3">
              <label htmlFor="gender" className="form-label">Gender</label>
              <select className="form-select" id="gender" value={formData.gender} onChange={handleChange}>
                <option value="">Select gender</option>
                <option value="M">M</option>
                <option value="F">F</option>
              </select>
            </div>
          </div>

          <div className="col-lg-6">
            {["province", "town", "municipality"].map(field => (
              <div className="mb-3" key={field}>
                <label htmlFor={field} className="form-label">
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                {field === "province" ? (
                  <select className="form-control" id="province" value={formData.province} onChange={handleChange}>
                    <option value="">Select province</option>
                    <option value="Kongo-Central">Kongo-Central</option>
                    <option value="Ituri">Ituri</option>
                    <option value="Tshopo">Tshopo</option>
                    <option value="Kasai-Central">Kasai-Central</option>
                    <option value="Kasai">Kasai</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    className="form-control"
                    id={field}
                    value={formData[field] || ""}
                    onChange={handleChange}
                  />
                )}
              </div>
            ))}

            <div className="mb-3">
              <label htmlFor="complaintType" className="form-label">Complaint Type</label>
              <select className="form-control" id="complaintType" value={formData.complaintType} onChange={handleChange}>
                <option value="">Select complaint</option>
                {["INTERNET", "MOBILE", "BILLING", "NETWORK", "SERVICE"].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="col-lg-12">
            <div className="mb-3">
              <label htmlFor="complaintStatus" className="form-label">Complaint Status</label>
              <select className="form-control" id="complaintStatus" value={formData.complaintStatus} onChange={handleChange}>
                <option value="">Select status</option>
                {["OPEN", "CLOSED", "ONGOING"].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <textarea
              className="form-control mb-3"
              id="content"
              placeholder="Describe your complaint..."
              value={formData.content || ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-white border" style={{ backgroundColor: "#fff", color: "red" }}>
            {isEditMode ? "Update Complaint" : "Submit Complaint"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditForm;
