"use client";

import { useEffect, useState } from "react";
import "./styles.css";

type Automation = {
  _id: string;
  name: string;
};

type CreateAutomationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
  onLoad?: (id: string) => void;
  disableClose?: boolean;
  showLoadOption?: boolean;
};

const CreateAutomationModal = ({
  isOpen,
  onClose,
  onCreate,
  onLoad,
  disableClose = false,
  showLoadOption = false
}: CreateAutomationModalProps) => {
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"create" | "load">("create");
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [selectedAutomationId, setSelectedAutomationId] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && showLoadOption) {
      setLoading(true);
      fetch("/api/automations")
        .then((res) => res.json())
        .then((data) => {
          setAutomations(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [isOpen, showLoadOption]);

  useEffect(() => {
    if (!isOpen) {
      setName("");
      setSelectedAutomationId("");
      setMode("create");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "create") {
      onCreate(name || `Automation ${new Date().toLocaleString()}`);
      setName("");
      onClose();
    } else if (mode === "load" && selectedAutomationId && onLoad) {
      onLoad(selectedAutomationId);
      setSelectedAutomationId("");
      onClose();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !disableClose) {
      setName("");
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal">
        <div className="modal-header">
          <h2>{showLoadOption ? "Get Started" : "New Automation"}</h2>
          {!disableClose && (
            <button className="modal-close" onClick={onClose}>
              ×
            </button>
          )}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {showLoadOption && (
              <div className="form-field">
                <div className="mode-tabs">
                  <button
                    type="button"
                    className={`mode-tab ${mode === "create" ? "active" : ""}`}
                    onClick={() => setMode("create")}
                  >
                    Create New
                  </button>
                  <button
                    type="button"
                    className={`mode-tab ${mode === "load" ? "active" : ""}`}
                    onClick={() => setMode("load")}
                  >
                    Load Existing
                  </button>
                </div>
              </div>
            )}

            {mode === "create" ? (
              <div className="form-field">
                <label htmlFor="automation-name">Name</label>
                <input
                  id="automation-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter automation name"
                  autoFocus
                />
              </div>
            ) : (
              <div className="form-field">
                <label htmlFor="automation-select">Select Automation</label>
                {loading ? (
                  <div className="loading-text">Loading...</div>
                ) : automations.length === 0 ? (
                  <div className="empty-text">No saved automations found</div>
                ) : (
                  <select
                    id="automation-select"
                    value={selectedAutomationId}
                    onChange={(e) => setSelectedAutomationId(e.target.value)}
                    className="automation-select"
                  >
                    <option value="">Select an automation...</option>
                    {automations.map((automation) => (
                      <option key={automation._id} value={automation._id}>
                        {automation.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}
          </div>
          <div className="modal-footer">
            {!disableClose && (
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="btn-save"
              disabled={mode === "load" && !selectedAutomationId}
            >
              {mode === "create" ? "Create" : "Load"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAutomationModal;
