"use client";

import { useState, useEffect } from "react";
import { Node } from "@xyflow/react";
import "./styles.css";

type NodeEditModalProps = {
  node: Node | null;
  onSave: (nodeId: string, data: { name: string; label: string }) => void;
  onClose: () => void;
};

const NodeEditModal = ({ node, onSave, onClose }: NodeEditModalProps) => {
  const [name, setName] = useState("");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (node) {
      setName((node.data?.name as string) || "");
      setLabel((node.data?.label as string) || "");
    }
  }, [node]);

  if (!node) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(node.id, { name, label });
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal">
        <div className="modal-header">
          <h2>Edit Node</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-field">
              <label htmlFor="node-name">Name</label>
              <input
                id="node-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>
            <div className="form-field">
              <label htmlFor="node-label">Label</label>
              <input
                id="node-label"
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NodeEditModal;
