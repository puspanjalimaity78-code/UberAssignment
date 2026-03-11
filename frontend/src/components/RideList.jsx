import React, { useEffect, useState } from "react";
import axios from "axios";

function RideList() {
  const [rides, setRides] = useState([]);
  const [editRideId, setEditRideId] = useState(null);
  const [editData, setEditData] = useState({
    customerName: "",
    pickupLocation: "",
    dropLocation: "",
    cabType: "",
    fare: "",
    status: "",
  });

  const fetchRides = async () => {
    try {
      const res = await axios.get("http://localhost:6500/api/rides");
      setRides(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRides();
  }, []);

 const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:6500/api/rides/${id}`);
    fetchRides();
  } catch (error) {
    console.log(error);
  }
};

  const handleEditClick = (ride) => {
    setEditRideId(ride._id);
    setEditData({
      customerName: ride.customerName,
      pickupLocation: ride.pickupLocation,
      dropLocation: ride.dropLocation,
      cabType: ride.cabType,
      fare: ride.fare,
      status: ride.status,
    });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (id) => {
  try {
    await axios.put(`http://localhost:6500/api/rides/${id}`, editData);
    setEditRideId(null);
    fetchRides();
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="card p-4 shadow">
      <h3 className="mb-3">All Ride Bookings</h3>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Pickup</th>
              <th>Drop</th>
              <th>Cab Type</th>
              <th>Fare</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rides.length > 0 ? (
              rides.map((ride) => (
                <tr key={ride._id}>
                  <td>
                    {editRideId === ride._id ? (
                      <input
                        type="text"
                        name="customerName"
                        value={editData.customerName}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    ) : (
                      ride.customerName
                    )}
                  </td>

                  <td>
                    {editRideId === ride._id ? (
                      <input
                        type="text"
                        name="pickupLocation"
                        value={editData.pickupLocation}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    ) : (
                      ride.pickupLocation
                    )}
                  </td>

                  <td>
                    {editRideId === ride._id ? (
                      <input
                        type="text"
                        name="dropLocation"
                        value={editData.dropLocation}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    ) : (
                      ride.dropLocation
                    )}
                  </td>

                  <td>
                    {editRideId === ride._id ? (
                      <input
                        type="text"
                        name="cabType"
                        value={editData.cabType}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    ) : (
                      ride.cabType
                    )}
                  </td>

                  <td>
                    {editRideId === ride._id ? (
                      <input
                        type="number"
                        name="fare"
                        value={editData.fare}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    ) : (
                      ride.fare
                    )}
                  </td>

                  <td>
                    {editRideId === ride._id ? (
                      <select
                        name="status"
                        value={editData.status}
                        onChange={handleEditChange}
                        className="form-control"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    ) : (
                      ride.status
                    )}
                  </td>

                  <td>
                    {editRideId === ride._id ? (
                      <>
                        <button
                          className="btn btn-success btn-sm me-2"
                          onClick={() => handleUpdate(ride._id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setEditRideId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => handleEditClick(ride)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(ride._id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No rides found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RideList;