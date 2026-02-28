import { useDnD } from "../contexts/DnDContext";
import "./styles.css";

const Sidebar = () => {
  const { setType } = useDnD();

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    setType(nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div
          className="dndnode input"
          onDragStart={(event) => onDragStart(event, "input")}
          draggable
          title="Input Node"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </div>
        <div
          className="dndnode"
          onDragStart={(event) => onDragStart(event, "default")}
          draggable
          title="Default Node"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="12" r="2"></circle>
            <path d="M9 8v1M9 15v1M5.6 10.2l.8.6M11.6 13.2l.8.6M5.6 13.8l.8-.6M11.6 10.8l.8-.6"></path>
            <circle cx="17" cy="8" r="1.5"></circle>
            <path d="M17 5.5v.5M17 10v.5M14.4 6.9l.6.4M18.4 9.1l.6.4M14.4 9.1l.6-.4M18.4 6.9l.6-.4"></path>
            <circle cx="17" cy="17" r="1.5"></circle>
            <path d="M17 14.5v.5M17 19v.5M14.4 15.9l.6.4M18.4 18.1l.6.4M14.4 18.1l.6-.4M18.4 15.9l.6-.4"></path>
          </svg>
        </div>
        <div
          className="dndnode delay"
          onDragStart={(event) => onDragStart(event, "delay")}
          draggable
          title="Delay Node"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        </div>
        <div
          className="dndnode email"
          onDragStart={(event) => onDragStart(event, "email")}
          draggable
          title="Email Node"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </div>
        <div
          className="dndnode output"
          onDragStart={(event) => onDragStart(event, "output")}
          draggable
          title="Output Node"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
