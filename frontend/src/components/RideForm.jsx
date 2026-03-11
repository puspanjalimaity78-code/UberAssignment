import React, { useState } from "react";
import axios from "axios";

function RideForm() {
  const [formData, setFormData] = useState({
    customerName: "",
    pickupLocation: "",
    dropLocation: "",
    cabType: "",
    fare: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:6500/api/rides", formData);
      alert("Ride booked successfully");
      setFormData({
        customerName: "",
        pickupLocation: "",
        dropLocation: "",
        cabType: "",
        fare: "",
        status: "Pending",
      });
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Failed to book ride");
    }
  };

  return (
    <div className="card p-4 shadow mb-4">
      <h3 className="mb-3">Book a Ride</h3>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="customerName"
              placeholder="Customer Name"
              className="form-control"
              value={formData.customerName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="pickupLocation"
              placeholder="Pickup Location"
              className="form-control"
              value={formData.pickupLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="dropLocation"
              placeholder="Drop Location"
              className="form-control"
              value={formData.dropLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <input
              type="text"
              name="cabType"
              placeholder="Cab Type"
              className="form-control"
              value={formData.cabType}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <input
              type="number"
              name="fare"
              placeholder="Fare"
              className="form-control"
              value={formData.fare}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <select
              name="status"
              className="form-control"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Accepted">Accepted</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-dark w-100">
          Add Ride
        </button>
      </form>
    </div>
  );
}

export default RideForm;