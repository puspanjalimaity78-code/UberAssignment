import React from "react";
import RideForm from "./components/RideForm";
import RideList from "./components/RideList";

function App() {
  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Ola / Uber Booking SYSTEM</h1>
      <RideForm />
      <RideList />
    </div>
  );
}

export default App;