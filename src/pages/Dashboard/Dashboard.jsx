import React from "react";
import {  FaUserPlus } from "react-icons/fa";
import Header from "../../components/layout/Header/Header";
import PersonnelFilters from "../../components/personnel/PersonnelFilters/PersonnelFilters";
import PersonnelTable from "../../components/personnel/PersonnelTable/PersonnelTable";
import PersonnelModal from "../../components/personnel/PersonnelModal/PersonnelModal";
import DistributionChart from "../../components/charts/DistributionChart/DistributionChart";
import AiInsightsCard from "../../components/insights/AiInsightsCard/AiInsightsCard";
import ActivityFeed from "../../components/activityLog/ActivityFeed/ActivityFeed";
import usePersonnel from "../../components/hooks/usePersonnel";
import useModal from "../../components/hooks/useModal";
import useInsights from "../../components/hooks/useInsights";
import useActivityLog from "../../components/hooks/useActivityLog";

const Dashboard = () => {
  const {
    data,
    pagination,
    distribution,
    loading,
    filters,
    addPersonnel,
    editPersonnel,
    removePersonnel,
    updateFilters,
    goToPage,
  } = usePersonnel();

  const { isOpen, isEditing, editingItem, openAddModal, openEditModal, closeModal } =
    useModal();

  const insights = useInsights();
  const activityLog = useActivityLog();

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this soldier?")) {
      removePersonnel(id);
    }
  };

  const handleSave = (idOrPayload, payload) => {
    if (payload) {
      return editPersonnel(idOrPayload, payload);
    }
    return addPersonnel(idOrPayload);
  };

  return (
    <div className="dashboard-page">
      <Header totalCount={pagination?.total || 0} />

      <AiInsightsCard
        summary={insights.summary}
        stats={insights.stats}
        loading={insights.loading}
        error={insights.error}
      />

      <PersonnelFilters filters={filters} onFilterChange={updateFilters}>
        <button className="btn-primary" onClick={openAddModal}>
          <FaUserPlus size={15} />
          Add New Soldier
        </button>
      </PersonnelFilters>

      <div className="dashboard-grid">
        <div className="glass-card">
          <PersonnelTable
            data={data}
            loading={loading}
            pagination={pagination}
            onPageChange={goToPage}
            onEdit={openEditModal}
            onDelete={handleDelete}
          />
        </div>

        <div className="dashboard-stack">
          <div className="glass-card">
            <DistributionChart data={distribution} loading={loading} />
          </div>

          <div className="glass-card">
            <h4 className="dashboard-page__section-title">Recent Activity</h4>
            <ActivityFeed
              activities={activityLog.activities}
              loading={activityLog.loading}
            />
          </div>
        </div>
      </div>

      <PersonnelModal
        show={isOpen}
        isEditing={isEditing}
        editingItem={editingItem}
        onClose={closeModal}
        onSave={handleSave}
      />
    </div>
  );
};

export default Dashboard;