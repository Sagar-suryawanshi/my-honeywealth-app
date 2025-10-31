import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import SalariedForm from "./components/SalariadForm";
import BusinessForm from "./components/BusinessForm";
import CombinedForm from "./components/CombinedForm";
import { SALARIED_PERSON, BUSINESS_PERSON, COMBINED_PERSON } from "./constants/ConstantProperties";
import Header from "./constants/Header";


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path={SALARIED_PERSON} element={<SalariedForm />} />
        <Route path={BUSINESS_PERSON} element={<BusinessForm />} />
        <Route path={COMBINED_PERSON} element={<CombinedForm />} />
      </Routes>
    </Router>
  );
}

export default App;
