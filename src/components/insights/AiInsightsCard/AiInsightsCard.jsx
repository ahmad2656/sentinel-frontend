import React from "react";
import { FaRobot } from "react-icons/fa";
import Loader from "../../common/Loader/Loader";

const AiInsightsCard = ({ summary, stats, loading, error }) => {
  return (
    <div className="insights-card">
      <div className="insights-card__header">
        <FaRobot size={20} color="#58a6ff" />
        <h3 className="insights-card__title">AI Insights</h3>
      </div>

      {loading && (
        <div className="insights-card__loading">
          <Loader size={16} text="Generating insights..." />
        </div>
      )}

      {!loading && error && <p className="insights-card__summary">{error}</p>}

      {!loading && !error && (
        <>
          <p className="insights-card__summary">{summary}</p>

          {stats && (
            <div className="insights-card__stats">
              <div className="insights-card__stat">
                <span className="insights-card__stat-value">{stats.total}</span>
                <span className="insights-card__stat-label">Total</span>
              </div>
              <div className="insights-card__stat">
                <span className="insights-card__stat-value">{stats.avgAge}</span>
                <span className="insights-card__stat-label">Avg Age</span>
              </div>
              <div className="insights-card__stat">
                <span className="insights-card__stat-value">{stats.recentCount}</span>
                <span className="insights-card__stat-label">Added (30d)</span>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AiInsightsCard;