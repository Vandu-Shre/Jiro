"use client";

import { useEffect, useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import "./styles.css";

type Automation = {
  _id: string;
  name: string;
};

type NavbarProps = {
  onCreate: () => void;
  onSave: () => void;
  saving: boolean;
  autoSave: boolean;
  setAutoSave: (autoSave: boolean) => void;
  onLoadAutomation: (id: string) => void;
  currentAutomationId: string | null;
};

const Navbar = ({ onCreate, onSave, saving, autoSave, setAutoSave, onLoadAutomation, currentAutomationId }: NavbarProps) => {
  const { darkMode, setDarkMode } = useTheme();
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const fetchAutomations = async () => {
      try {
        const response = await fetch("/api/automations");
        if (response.ok) {
          const data = await response.json();
          setAutomations(data);
        }
      } catch (error) {
        console.error("Failed to fetch automations:", error);
      }
    };
    fetchAutomations();
  }, [saving, currentAutomationId]);

  const handleSelect = (id: string) => {
    onLoadAutomation(id);
    setDropdownOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-brand">Jiro</div>
        <button className="navbar-btn" onClick={onCreate} title="Create">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
        <div className="dropdown">
          <button
            className="dropdown-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            title="Load automation"
          >
            <span className="dropdown-text">
              {currentAutomationId
                ? automations.find((a) => a._id === currentAutomationId)?.name || "Select"
                : "Select"}
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          {dropdownOpen && (
            <div className="dropdown-menu">
              {automations.length === 0 ? (
                <div className="dropdown-item disabled">No automations saved</div>
              ) : (
                automations.map((automation) => (
                  <div
                    key={automation._id}
                    className={`dropdown-item ${automation._id === currentAutomationId ? "active" : ""}`}
                    onClick={() => handleSelect(automation._id)}
                  >
                    {automation.name}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
        <button
          className="navbar-btn"
          onClick={onSave}
          disabled={saving || autoSave}
          title={saving ? "Saving..." : "Save"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
            <polyline points="17 21 17 13 7 13 7 21"></polyline>
            <polyline points="7 3 7 8 15 8"></polyline>
          </svg>
        </button>
        <label className="toggle">
          <input
            type="checkbox"
            checked={autoSave}
            onChange={(e) => setAutoSave(e.target.checked)}
          />
          <span className="toggle-slider"></span>
          <span className="toggle-label">Auto save</span>
        </label>
      </div>
      <div className="navbar-right">
        <label className="toggle">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
          />
          <span className="toggle-slider"></span>
          <span className="toggle-label">Dark mode</span>
        </label>
      </div>
    </nav>
  );
};

export default Navbar;
