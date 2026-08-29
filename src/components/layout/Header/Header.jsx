import React from "react";
import { FaShieldAlt, FaUsers } from "react-icons/fa";

const Header = ({ totalCount }) => {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <div className="app-header__icon">
          <FaShieldAlt size={24} color="#fff" />
        </div>
        <div>
          <h1 className="app-header__title">Sentinel</h1>
          <p className="app-header__subtitle">Personnel Management System</p>
        </div>
      </div>

      <div className="app-header__badge">
        <FaUsers size={19} color="#58a6ff" />
        Total Soldiers
        <span className="app-header__badge-value">{totalCount}</span>
      </div>
    </header>
  );
};

export default Header;