const express = require("express");
const router = express.Router();

const {
  createRide,
  getAllRides,
  getSingleRide,
  updateRide,
  deleteRide,
} = require("../controller/ridecontroller");

router.post("/rides", createRide);
router.get("/rides", getAllRides);
router.get("/rides/:id", getSingleRide);
router.put("/rides/:id", updateRide);
router.delete("/rides/:id", deleteRide);

module.exports = router;