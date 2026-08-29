import React from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import Loader from "../../common/Loader/Loader";

const actionConfig = {
  CREATE: { icon: <FaPlus size={14} />, color: "#3fb950" },
  UPDATE: { icon: <FaEdit size={14} />, color: "#ffc107" },
  DELETE: { icon: <FaTrash size={14} />, color: "#ff4d4d" },
};

const formatTimestamp = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

const ActivityFeed = ({ activities, loading }) => {
  if (loading) {
    return (
      <div className="dashboard-page__loader-wrapper">
        <Loader text="Loading activity..." />
      </div>
    );
  }

  if (!activities || activities.length === 0) {
    return <p className="activity-feed__empty">No activity recorded yet.</p>;
  }

  return (
    <div className="activity-feed">
      {activities.map((activity) => {
        const config = actionConfig[activity.action] || actionConfig.CREATE;

        return (
          <div
            key={activity._id}
            className={`activity-feed__item activity-feed__item--${activity.action.toLowerCase()}`}
          >
            <div
              className="activity-feed__icon"
              style={{ color: config.color, borderColor: config.color }}
            >
              {config.icon}
            </div>
            <div className="activity-feed__content">
              <span className="activity-feed__description">
                {activity.description}
              </span>
              <span className="activity-feed__timestamp">
                {formatTimestamp(activity.createdAt)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ActivityFeed;
