import React from "react";
import { FaEdit, FaTrash, FaFileCsv } from "react-icons/fa";
import Loader from "../../common/Loader/Loader";
import Pagination from "../../common/Pagination/Pagination";
import { exportToCsv } from "../../utils/exportToCsv";

const PersonnelTable = ({
  data,
  loading,
  pagination,
  onPageChange,
  onEdit,
  onDelete,
}) => {
  if (loading) {
    return (
      <div className="dashboard-page__loader-wrapper">
        <Loader text="Loading personnel..." />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <p className="personnel-table__empty">No personnel found.</p>;
  }

  const handleExport = () => {
    exportToCsv(data, "personnel-export.csv");
  };

  return (
    <div>
      <div className="personnel-table__toolbar">
        <button
          className="personnel-table__export-btn"
          onClick={handleExport}
        >
          <FaFileCsv />
          Export CSV
        </button>
      </div>

      <div className="personnel-table-wrapper">
        <table className="personnel-table">
          <thead>
            <tr>
              <th className="personnel-table__head">Name</th>
              <th className="personnel-table__head">Rank</th>
              <th className="personnel-table__head">Unit</th>
              <th className="personnel-table__head">Category</th>
              <th className="personnel-table__head">Status</th>
              <th className="personnel-table__head">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item._id} className="personnel-table__row">
                <td className="personnel-table__cell">{item.full_name}</td>
                <td className="personnel-table__cell">
                  <span className="personnel-table__badge">{item.rank}</span>
                </td>
                <td className="personnel-table__cell">{item.unit}</td>
                <td className="personnel-table__cell">
                  <span className="personnel-table__badge">{item.category}</span>
                </td>
                <td className="personnel-table__cell">
                  <span
                    className={`personnel-table__badge personnel-table__badge--${item.status}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="personnel-table__cell">
                  <div className="personnel-table__actions">
                    <button
                      className="personnel-table__icon-btn personnel-table__icon-btn--edit"
                      onClick={() => onEdit(item)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="personnel-table__icon-btn personnel-table__icon-btn--delete"
                      onClick={() => onDelete(item._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="personnel-cards">
        {data.map((item) => (
          <div key={item._id} className="personnel-card">
            <div className="personnel-card__header">
              <span className="personnel-card__name">{item.full_name}</span>
              <div className="personnel-table__actions">
                <button
                  className="personnel-table__icon-btn personnel-table__icon-btn--edit"
                  onClick={() => onEdit(item)}
                >
                  <FaEdit />
                </button>
                <button
                  className="personnel-table__icon-btn personnel-table__icon-btn--delete"
                  onClick={() => onDelete(item._id)}
                >
                  <FaTrash />
                </button>
              </div>
            </div>

            <div className="personnel-card__badges">
              <span className="personnel-table__badge">{item.rank}</span>
              <span className="personnel-table__badge">{item.category}</span>
              <span
                className={`personnel-table__badge personnel-table__badge--${item.status}`}
              >
                {item.status}
              </span>
            </div>

            <div className="personnel-card__row">
              <span className="personnel-card__label">Unit</span>
              <span className="personnel-card__value">{item.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {pagination && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};

export default PersonnelTable;