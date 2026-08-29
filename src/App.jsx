import React from "react";
import PageWrapper from "./components/layout/PageWrapper/PageWrapper";
import Dashboard from "./pages/Dashboard/Dashboard";
import "../src/components/styles/main.scss";
import "bootstrap/dist/css/bootstrap.min.css";
const App = () => {
  return (
    <PageWrapper>
      <Dashboard />
    </PageWrapper>
  );
};

export default App;
