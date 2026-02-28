import { useDnD } from "../contexts/DnDContext";
import { useTheme } from "../contexts/ThemeContext";
import "./styles.css";

const Sidebar = () => {
  const { setType } = useDnD();
  const { darkMode, setDarkMode } = useTheme();

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    setType(nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <div className="description">You can drag these nodes.</div>
        <div
          className="dndnode input"
          onDragStart={(event) => onDragStart(event, "input")}
          draggable
        >
          Input Node
        </div>
        <div
          className="dndnode"
          onDragStart={(event) => onDragStart(event, "default")}
          draggable
        >
          Default Node
        </div>
        <div
          className="dndnode output"
          onDragStart={(event) => onDragStart(event, "output")}
          draggable
        >
          Output Node
        </div>
      </div>
      <div className="sidebar-footer">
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
    </aside>
  );
};
export default Sidebar;
