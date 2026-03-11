const Ride = require("../model/Ride");

// Create Ride
exports.createRide = async (req, res) => {
  try {
    const { customerName, pickupLocation, dropLocation, cabType, fare, status } = req.body;

    const newRide = new Ride({
      customerName,
      pickupLocation,
      dropLocation,
      cabType,
      fare,
      status,
    });

    const savedRide = await newRide.save();

    res.status(201).json({
      success: true,
      message: "Ride booked successfully",
      data: savedRide,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create ride",
      error: error.message,
    });
  }
};

// Get All Rides
exports.getAllRides = async (req, res) => {
  try {
    const rides = await Ride.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rides.length,
      data: rides,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch rides",
      error: error.message,
    });
  }
};

// Get Single Ride
exports.getSingleRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    res.status(200).json({
      success: true,
      data: ride,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch ride",
      error: error.message,
    });
  }
};

// Update Ride
exports.updateRide = async (req, res) => {
  try {
    const updatedRide = await Ride.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedRide) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ride updated successfully",
      data: updatedRide,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update ride",
      error: error.message,
    });
  }
};

// Delete Ride
exports.deleteRide = async (req, res) => {
  try {
    const deletedRide = await Ride.findByIdAndDelete(req.params.id);

    if (!deletedRide) {
      return res.status(404).json({
        success: false,
        message: "Ride not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ride deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete ride",
      error: error.message,
    });
  }
};
