import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import is_allowed from "./Save";
import "../App.css";

const Form = () => {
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

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  // 🔎 Charger la plainte si mode édition
  useEffect(() => {
    if (isEditMode) {
      setLoading(true);
      fetch(`http://192.168.1.103:8080/api/complaint/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Erreur lors du chargement");
          return res.json();
        })
        .then((data) => setFormData({ ...data }))
        .catch((err) =>
          setAlert({ type: "danger", message: "❌ " + err.message })
        )
        .finally(() => setLoading(false));
    }
  }, [id, isEditMode]);

  // 🔄 Mettre à jour les champs
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // ✅ Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: "", message: "" });

    const payload = {
      ...formData,
      submissionDate: isEditMode
        ? formData.submissionDate
        : new Date().toISOString().split("T")[0],
    };

    try {
      if (isEditMode) {
        // Mode édition → PUT
        const res = await fetch(
          `http://192.168.1.103:8080/api/complaint/${id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        if (res.ok) {
          setAlert({
            type: "success",
            message: "✅ Complaint updated successfully!",
          });
          setTimeout(() => navigate("/"), 1500);
        } else {
          throw new Error("Update failed");
        }
      } else {
        // Mode création → save.js
        const result = await is_allowed(payload);

        if (result.success) {
          setAlert({ type: "success", message: result.message });
          setTimeout(() => navigate("/"), 1500);
        } else {
          setAlert({ type: "warning", message: result.message });
        }
      }
    } catch (err) {
      setAlert({ type: "danger", message: "❌ " + err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <Navbar />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">
          {isEditMode ? "Edit Complaint" : "New Complaint"}
        </h2>
      </div>

      {/* 🔔 Alert dynamique */}
      {alert.message && (
        <div className={`alert alert-${alert.type}`} role="alert">
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row text-start">
          {/* Colonne gauche */}
          <div className="col-md-6">
            <div className="mb-3">
              <label htmlFor="msisdn" className="form-label">
                MSISDN
              </label>
              <input
                type="text"
                className="form-control"
                id="msisdn"
                value={formData.msisdn}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="firstName" className="form-label">
                First Name
              </label>
              <input
                type="text"
                className="form-control"
                id="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="lastName" className="form-label">
                Last Name
              </label>
              <input
                type="text"
                className="form-control"
                id="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="gender" className="form-label">
                Gender
              </label>
              <select
                className="form-select"
                id="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select gender</option>
                <option value="M">M</option>
                <option value="F">F</option>
              </select>
            </div>
          </div>

          {/* Colonne droite */}
          <div className="col-md-6">
            <div className="mb-3">
              <label htmlFor="province" className="form-label">
                Province
              </label>
              <select
                className="form-select"
                id="province"
                value={formData.province}
                onChange={handleChange}
                required
              >
                <option value="">Select province</option>
                <option value="Kongo-Central">Kongo-Central</option>
                <option value="Ituri">Ituri</option>
                <option value="Tshopo">Tshopo</option>
                <option value="Kasai-Central">Kasai-Central</option>
                <option value="Kasai">Kasai</option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="town" className="form-label">
                Town
              </label>
              <input
                type="text"
                className="form-control"
                id="town"
                value={formData.town}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="municipality" className="form-label">
                Municipality
              </label>
              <input
                type="text"
                className="form-control"
                id="municipality"
                value={formData.municipality}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="complaintType" className="form-label">
                Complaint Type
              </label>
              <select
                className="form-select"
                id="complaintType"
                value={formData.complaintType}
                onChange={handleChange}
                required
              >
                <option value="">Select complaint type</option>
                <option value="INTERNET">INTERNET</option>
                <option value="MOBILE">MOBILE</option>
                <option value="BILLING">BILLING</option>
                <option value="NETWORK">NETWORK</option>
                <option value="SERVICE">SERVICE</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statut */}
        <div className="mb-3">
          <label htmlFor="complaintStatus" className="form-label">
            Complaint Status
          </label>
          <select
            className="form-select"
            id="complaintStatus"
            value={formData.complaintStatus}
            onChange={handleChange}
            required
          >
            <option value="">Select status</option>
            <option value="OPEN">OPEN</option>
            <option value="ONGOING">ONGOING</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label htmlFor="content" className="form-label">
            Description
          </label>
          <textarea
            className="form-control"
            id="content"
            rows="4"
            value={formData.content}
            onChange={handleChange}
            placeholder="Describe your complaint..."
            required
          />
        </div>

        {/* Bouton */}
        <div className="d-flex justify-content-end">
          <button
            type="submit"
            className="btn btn-light text-danger px-4"
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : isEditMode
              ? "Update Complaint"
              : "Submit Complaint"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
