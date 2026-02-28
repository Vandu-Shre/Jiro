"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  addEdge,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  NodeTypes,
  OnConnect,
  ReactFlow,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from "@xyflow/react";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import NodeEditModal from "./NodeEditModal";
import CreateAutomationModal from "./CreateAutomationModal";
import { useDnD } from "../contexts/DnDContext";
import { useTheme } from "../contexts/ThemeContext";

import "@xyflow/react/dist/style.css";
import "./styles.css";
import StartNode from "./nodes/StartNode";
import EndNode from "./nodes/EndNode";
import DefaultNode from "./nodes/DefaultNode";
import DelayNode from "./nodes/DelayNode";
import EmailNode from "./nodes/EmailNode";

let id = 0;
const getId = () => `dndnode_${id++}`;

// list of possible node types
const nodeTypes: NodeTypes = {
  input: StartNode,
  output: EndNode,
  default: DefaultNode,
  delay: DelayNode,
  email: EmailNode,
};

const AutomationBuilder = () => {
  const reactFlowWrapper = useRef(null);

  const { screenToFlowPosition } = useReactFlow();
  const { type } = useDnD();
  const { darkMode, setDarkMode } = useTheme();

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [editingNode, setEditingNode] = useState<Node | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(true);
  const [isInitialModal, setIsInitialModal] = useState(true);
  const [autoSave, setAutoSave] = useState(false);
  const [saving, setSaving] = useState(false);
  const [automationId, setAutomationId] = useState<string | null>(null);
  const isInitialLoad = useRef(true);

  // Auto save effect with debouncing
  useEffect(() => {
    if (!autoSave || isInitialLoad.current) return;

    const timeoutId = setTimeout(async () => {
      setSaving(true);
      try {
        if (automationId) {
          // Update existing automation
          await fetch(`/api/automations/${automationId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nodes, edges }),
          });
        } else {
          // Create new automation
          const response = await fetch("/api/automations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: `Automation ${new Date().toLocaleString()}`,
              nodes,
              edges,
            }),
          });
          const data = await response.json();
          setAutomationId(data._id);
        }
      } catch (error) {
        console.error("Auto save failed:", error);
      } finally {
        setSaving(false);
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [nodes, edges, autoSave, automationId]);

  // Manual save handler
  const handleSave = useCallback(async () => {
    setSaving(true);
    try {
      if (automationId) {
        await fetch(`/api/automations/${automationId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nodes, edges }),
        });
      } else {
        const response = await fetch("/api/automations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: `Automation ${new Date().toLocaleString()}`,
            nodes,
            edges,
          }),
        });
        const data = await response.json();
        setAutomationId(data._id);
      }
      alert("Automation saved successfully!");
    } catch (error) {
      console.error("Save failed:", error);
      alert("Failed to save automation");
    } finally {
      setSaving(false);
    }
  }, [nodes, edges, automationId]);

  // various callbacks
  const onConnect: OnConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      // check if the dropped element is valid
      if (!type) {
        return;
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });
      const getDefaultLabel = (nodeType: string) => {
        switch (nodeType) {
          case "input":
            return "Start";
          case "output":
            return "End";
          default:
            return `${nodeType.charAt(0).toUpperCase()}${nodeType.slice(1)}`;
        }
      };

      const getDefaultData = (nodeType: string) => {
        const label = getDefaultLabel(nodeType);
        if (nodeType === "delay") {
          return { label, delay: 1000 };
        }
        if (nodeType === "email") {
          return { label, email: "" };
        }
        return { label };
      };

      const newNode: Node = {
        id: getId(),
        type,
        position,
        data: getDefaultData(type),
      };

      setNodes((nds) => [...nds, newNode]);
      setEditingNode(newNode);
    },
    [screenToFlowPosition, type, setNodes]
  );

  const onNodeDoubleClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setEditingNode(node);
    },
    []
  );

  const handleModalSave = useCallback(
    (nodeId: string, data: { label: string; delay?: number; email?: string }) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === nodeId ? { ...node, data: { ...node.data, ...data } } : node
        )
      );
    },
    [setNodes]
  );

  const handleModalClose = useCallback(() => {
    setEditingNode(null);
  }, []);

  // Add node at center of viewport
  const addNodeAtCenter = useCallback((nodeType: string) => {
    const wrapper = reactFlowWrapper.current as HTMLElement | null;
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const position = screenToFlowPosition({ x: centerX, y: centerY });

    const getDefaultLabel = (type: string) => {
      switch (type) {
        case "input":
          return "Start";
        case "output":
          return "End";
        default:
          return `${type.charAt(0).toUpperCase()}${type.slice(1)}`;
      }
    };

    const getDefaultData = (type: string) => {
      const label = getDefaultLabel(type);
      if (type === "delay") {
        return { label, delay: 1000 };
      }
      if (type === "email") {
        return { label, email: "" };
      }
      return { label };
    };

    const newNode: Node = {
      id: getId(),
      type: nodeType,
      position,
      data: getDefaultData(nodeType),
    };

    setNodes((nds) => [...nds, newNode]);
    setEditingNode(newNode);
  }, [screenToFlowPosition, setNodes]);

  const handleCreateClick = useCallback(() => {
    setIsInitialModal(false);
    setShowCreateModal(true);
  }, []);

  const handleCreateAutomation = useCallback(async (name: string) => {
    try {
      const response = await fetch("/api/automations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          nodes: [],
          edges: [],
        }),
      });
      if (response.ok) {
        const data = await response.json();
        isInitialLoad.current = true;
        setNodes([]);
        setEdges([]);
        setAutomationId(data._id);
        isInitialLoad.current = false;
        setIsInitialModal(false);
      }
    } catch (error) {
      console.error("Failed to create automation:", error);
    }
  }, [setNodes, setEdges]);

  const handleLoadAutomation = useCallback(async (id: string) => {
    try {
      const response = await fetch(`/api/automations/${id}`);
      if (response.ok) {
        const automation = await response.json();
        isInitialLoad.current = true;
        setNodes(automation.nodes || []);
        setEdges(automation.edges || []);
        setAutomationId(automation._id);
        isInitialLoad.current = false;
      }
    } catch (error) {
      console.error("Failed to load automation:", error);
    }
  }, [setNodes, setEdges]);

  const handleExport = useCallback(() => {
    const workflow = {
      name: `Workflow Export ${new Date().toISOString()}`,
      nodes,
      edges,
    };
    const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `workflow-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  const handleImport = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const workflow = JSON.parse(content);
        if (workflow.nodes && Array.isArray(workflow.nodes) && workflow.edges && Array.isArray(workflow.edges)) {
          isInitialLoad.current = true;
          setNodes(workflow.nodes);
          setEdges(workflow.edges);
          setAutomationId(null);
          isInitialLoad.current = false;
          alert("Workflow imported successfully!");
        } else {
          alert("Invalid workflow file format");
        }
      } catch (error) {
        console.error("Failed to import workflow:", error);
        alert("Failed to parse workflow file");
      }
    };
    reader.readAsText(file);
  }, [setNodes, setEdges]);

  // Keyboard shortcuts handler
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Skip if user is typing in an input field or modal is open
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable ||
        showCreateModal ||
        editingNode
      ) {
        return;
      }

      // Support both Cmd (Mac) and Ctrl (Windows/Linux)
      const modifier = event.metaKey || event.ctrlKey;

      if (modifier) {
        switch (event.key.toLowerCase()) {
          case "a":
            event.preventDefault();
            addNodeAtCenter("input"); // Start node
            break;
          case "b":
            event.preventDefault();
            addNodeAtCenter("output"); // End node
            break;
          case "e":
            event.preventDefault();
            addNodeAtCenter("email"); // Email node
            break;
          case "d":
            event.preventDefault();
            addNodeAtCenter("delay"); // Delay node
            break;
          case "s":
            event.preventDefault();
            handleSave(); // Save
            break;
          case "n":
            event.preventDefault();
            handleCreateClick(); // New automation
            break;
          case "o":
            event.preventDefault();
            handleExport(); // Export
            break;
          case "i":
            event.preventDefault();
            // Trigger import file dialog
            const input = document.createElement("input");
            input.type = "file";
            input.accept = ".json";
            input.onchange = (e) => {
              const file = (e.target as HTMLInputElement).files?.[0];
              if (file) handleImport(file);
            };
            input.click();
            break;
          case "k":
            event.preventDefault();
            setDarkMode(!darkMode); // Toggle dark mode
            break;
          case "j":
            event.preventDefault();
            setAutoSave(!autoSave); // Toggle auto save
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    addNodeAtCenter,
    handleSave,
    handleCreateClick,
    handleExport,
    handleImport,
    darkMode,
    setDarkMode,
    autoSave,
    showCreateModal,
    editingNode,
  ]);

  return (
    <div className="app-container">
      <Navbar
        onCreate={handleCreateClick}
        onSave={handleSave}
        saving={saving}
        autoSave={autoSave}
        setAutoSave={setAutoSave}
        onLoadAutomation={handleLoadAutomation}
        currentAutomationId={automationId}
        onExport={handleExport}
        onImport={handleImport}
      />
      <CreateAutomationModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateAutomation}
        onLoad={(id) => {
          handleLoadAutomation(id);
          setIsInitialModal(false);
        }}
        disableClose={isInitialModal}
        showLoadOption={isInitialModal}
      />
      <div className="automation-builder">
        <div className="reactflow-wrapper" ref={reactFlowWrapper}>
          <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeDoubleClick={onNodeDoubleClick}
          fitView
          className="overview"
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
        >
          <MiniMap zoomable pannable />
          <Controls />
          <Background />
        </ReactFlow>
      </div>
      <Sidebar />
      <NodeEditModal
        node={editingNode}
        onSave={handleModalSave}
        onClose={handleModalClose}
      />
      </div>
    </div>
  );
};

export default AutomationBuilder;
