import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination">
      <button
        className="pagination__btn"
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        <FaChevronLeft />
      </button>

      <span className="pagination__label">
        Page {currentPage} of {totalPages}
      </span>

      <button
        className="pagination__btn"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Pagination;