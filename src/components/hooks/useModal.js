import { useState } from "react";

const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const openAddModal = () => {
    setEditingItem(null);
    setIsOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setEditingItem(null);
  };

  return {
    isOpen,
    editingItem,
    isEditing: Boolean(editingItem),
    openAddModal,
    openEditModal,
    closeModal,
  };
};

export default useModal;