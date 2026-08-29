import React from "react";
import {
  FaListUl,
  FaShieldAlt,
  FaFighterJet,
  FaAnchor,
  FaCheckCircle,
  FaClock,
  FaUserSlash,
} from "react-icons/fa";
import SearchBar from "../../common/SearchBar/SearchBar";
import Select from "../../common/Select/Select";

const categoryOptions = [
  { value: "", label: "All Categories", icon: <FaListUl size={13} /> },
  { value: "army", label: "Army", icon: <FaShieldAlt size={13} /> },
  { value: "airforce", label: "Airforce", icon: <FaFighterJet size={13} /> },
  { value: "navy", label: "Navy", icon: <FaAnchor size={13} /> },
];

const statusOptions = [
  { value: "", label: "All Statuses", icon: <FaListUl size={13} /> },
  { value: "active", label: "Active", icon: <FaCheckCircle size={13} color="#3fb950" /> },
  { value: "on_leave", label: "On Leave", icon: <FaClock size={13} color="#ffc107" /> },
  { value: "retired", label: "Retired", icon: <FaUserSlash size={13} color="#ff4d4d" /> },
];

const PersonnelFilters = ({ filters, onFilterChange, children }) => {
  return (
    <div className="dashboard-toolbar">
      <div className="dashboard-toolbar__search">
        <SearchBar
          value={filters.search}
          onChange={(value) => onFilterChange({ search: value })}
          placeholder="Search by name or unit..."
        />
      </div>

      <div className="dashboard-toolbar__controls">
        <Select
          value={filters.category}
          onChange={(value) => onFilterChange({ category: value })}
          options={categoryOptions}
        />

        <Select
          value={filters.status}
          onChange={(value) => onFilterChange({ status: value })}
          options={statusOptions}
        />

        {children}
      </div>
    </div>
  );
};

export default PersonnelFilters;