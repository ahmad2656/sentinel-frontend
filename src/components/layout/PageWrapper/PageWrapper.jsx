import React from "react";
import { Toaster } from "react-hot-toast";

const PageWrapper = ({ children }) => {
  return (
    <div className="app-container">
      <Toaster position="top-right" />
      {children}
    </div>
  );
};

export default PageWrapper;