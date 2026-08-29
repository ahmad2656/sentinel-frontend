import React, { useState, useRef, useEffect } from "react";
import { FaChevronDown, FaCheck } from "react-icons/fa";

const Select = ({ value, onChange, options, placeholder = "Select..." }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className="custom-select" ref={wrapperRef}>
      <button
        type="button"
        className={`custom-select__trigger ${isOpen ? "custom-select__trigger--open" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="custom-select__trigger-label">
          {selectedOption?.icon}
          <span>{selectedOption ? selectedOption.label : placeholder}</span>
        </span>
        <FaChevronDown className="custom-select__icon" />
      </button>

      {isOpen && (
        <ul className="custom-select__menu">
          {options.map((option) => (
            <li
              key={option.value}
              className={`custom-select__option ${
                option.value === value ? "custom-select__option--active" : ""
              }`}
              onClick={() => handleSelect(option.value)}
            >
              <span className="custom-select__option-label">
                {option.icon} 
                <span>{option.label}</span>
              </span>
              {option.value === value && <FaCheck size={12} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Select;