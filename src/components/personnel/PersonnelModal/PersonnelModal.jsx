import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import PersonnelForm from "../PersonnelForm/PersonnelForm";

const PersonnelModal = ({ show, isEditing, editingItem, onClose, onSave }) => {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (formValues) => {
    setSubmitting(true);
    const payload = {
      ...formValues,
      age: Number(formValues.age),
      height: Number(formValues.height),
    };

    const success = isEditing
      ? await onSave(editingItem._id, payload)
      : await onSave(payload);

    setSubmitting(false);

    if (success) {
      onClose();
    }
  };

  return (
    <Modal show={show} onHide={onClose} centered className="personnel-modal">
      <Modal.Header closeButton closeVariant="white">
        <Modal.Title>{isEditing ? "Edit Soldier" : "Add New Soldier"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <PersonnelForm
          initialData={editingItem}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitting={submitting}
        />
      </Modal.Body>
    </Modal>
  );
};

export default PersonnelModal;