"use client";

import { useState, useEffect } from "react";
import { Node } from "@xyflow/react";
import "./styles.css";

const nodeTypeLabels: Record<string, string> = {
  input: "Start",
  default: "Default",
  delay: "Delay",
  email: "Email",
  output: "Output",
};

type NodeData = {
  label: string;
  delay?: number;
  email?: string;
};

type NodeEditModalProps = {
  node: Node | null;
  onSave: (nodeId: string, data: NodeData) => void;
  onClose: () => void;
};

const NodeEditModal = ({ node, onSave, onClose }: NodeEditModalProps) => {
  const [label, setLabel] = useState("");
  const [delay, setDelay] = useState(1000);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (node) {
      setLabel((node.data?.label as string) || "");
      setDelay((node.data?.delay as number) || 1000);
      setEmail((node.data?.email as string) || "");
    }
  }, [node]);

  if (!node) return null;

  const nodeTypeLabel = nodeTypeLabels[node.type || "default"] || "Default";
  const isDelayNode = node.type === "delay";
  const isEmailNode = node.type === "email";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: NodeData = { label };
    if (isDelayNode) {
      data.delay = delay;
    }
    if (isEmailNode) {
      data.email = email;
    }
    onSave(node.id, data);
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
              <label htmlFor="node-type">Type</label>
              <input
                id="node-type"
                type="text"
                value={nodeTypeLabel}
                disabled
              />
            </div>
            <div className="form-field">
              <label htmlFor="node-label">Label</label>
              <input
                id="node-label"
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                autoFocus
              />
            </div>
            {isDelayNode && (
              <div className="form-field">
                <label htmlFor="node-delay">Delay (ms)</label>
                <input
                  id="node-delay"
                  type="number"
                  value={delay}
                  onChange={(e) => setDelay(Number(e.target.value))}
                  min={0}
                />
              </div>
            )}
            {isEmailNode && (
              <div className="form-field">
                <label htmlFor="node-email">Email</label>
                <input
                  id="node-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                />
              </div>
            )}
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
