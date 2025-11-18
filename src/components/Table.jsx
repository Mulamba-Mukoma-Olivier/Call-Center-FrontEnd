import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import "../App.css";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default class Table extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      complaints: [],
      searchTerm: "",
      currentPage: 1,
      complaintsPerPage: 5,
      selectedComplaintId: null,
    };
  }

  componentDidMount() {
    fetch("http://192.168.1.103:8080/api/complaint")
      .then((response) => response.json())
      .then((data) => this.setState({ complaints: data }))
      .catch((error) => console.error(error));
  }

  handleSearch = (event) => {
    this.setState({ searchTerm: event.target.value, currentPage: 1 });
  };

  handlePageChange = (pageNumber) => {
    this.setState({ currentPage: pageNumber });
  };

  openDeleteModal = (id) => {
    this.setState({ selectedComplaintId: id }, () => {
      const modal = new window.bootstrap.Modal(
        document.getElementById("deleteModal")
      );
      modal.show();
    });
  };

  confirmDelete = () => {
    const { selectedComplaintId } = this.state;

    fetch(`http://192.168.1.103:8080/api/complaint/${selectedComplaintId}`, {
      method: "DELETE",
    })
      .then(() => {
        this.setState((prevState) => ({
          complaints: prevState.complaints.filter(
            (c) => c.id !== selectedComplaintId
          ),
          selectedComplaintId: null,
        }));
        const modal = window.bootstrap.Modal.getInstance(
          document.getElementById("deleteModal")
        );
        modal.hide();
      })
      .catch((error) => console.error("Error deleting complaint:", error));
  };

  exportToExcel = () => {
    const { complaints } = this.state;

    if (complaints.length === 0) return;

    const worksheet = XLSX.utils.json_to_sheet(complaints);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Complaints");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });

    saveAs(data, "complaints_list.xlsx");
  };

  render() {
    const { complaints, searchTerm, currentPage, complaintsPerPage } =
      this.state;

    const filteredComplaints = complaints.filter(
      (complaint) =>
        complaint.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.msisdn?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.complaintType
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())
    );

    const indexOfLast = currentPage * complaintsPerPage;
    const indexOfFirst = indexOfLast - complaintsPerPage;
    const currentComplaints = filteredComplaints.slice(
      indexOfFirst,
      indexOfLast
    );
    const totalPages = Math.ceil(filteredComplaints.length / complaintsPerPage);

    return (
      <div className="container mt-3 m-table">
        <Navbar />

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">List of Complaints</h2>
          <div>
            <button
              onClick={this.exportToExcel}
              className="btn btn-white m-2"
              style={{
                textDecoration: "none",
                background: "#fff",
                color: "red",
              }}
            >
              Export to Excel
            </button>
            <Link
              to="/"
              className="btn btn-white "
              style={{
                textDecoration: "none",
                background: "#fff",
                color: "red",
              }}
            >
              Back to Home
            </Link>
          </div>
        </div>

        <div className="d-flex justify-content-end mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search..."
            value={searchTerm}
            onChange={this.handleSearch}
            style={{ width: "400px" }}
          />
        </div>

        <table className="table table-striped" id="complaintsTable">
          <thead>
            <tr>
            <th>S. Date</th>
              <th>Status</th>
              <th>Firstname</th>
              <th>Lastname</th>
              <th>Type</th>
              <th>MSISDN</th>
              <th>Province</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentComplaints.length > 0 ? (
              currentComplaints.map((elm, index) => (
                <tr key={index}>
                <td className="flex">{elm.submissionDate}</td>
                 <td>{elm.complaintStatus}</td>
                  <td>{elm.firstName}</td>
                  <td>{elm.lastName}</td>
                  <td>{elm.complaintType}</td>
                  <td>{elm.msisdn}</td>
                  <td>{elm.province}</td>
                  <td className="d-flex">
                    <Link
                      to={`/view/${elm.id}`}
                      className="btn btn-success btn-sm text-white m-1"
                    >
                      View
                    </Link>
                    <Link
                      to={`/form/${elm.id}`}
                      className="btn btn-primary btn-sm text-white m-1"
                    >
                      Edit
                    </Link>
                    <button
                      className="btn btn-danger btn-sm m-1"
                      onClick={() => this.openDeleteModal(elm.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="text-center">
                  No complaints found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {totalPages > 1 && (
          <nav>
            <ul className="pagination justify-content-center">
              {[...Array(totalPages)].map((_, i) => (
                <li
                  key={i}
                  className={`page-item ${
                    currentPage === i + 1 ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => this.handlePageChange(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div
          className="modal fade"
          id="deleteModal"
          tabIndex="-1"
          aria-labelledby="deleteModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="deleteModalLabel">
                  Confirm Deletion
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body">
                Are you sure you want to delete this complaint?
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={this.confirmDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
