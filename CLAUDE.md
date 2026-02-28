# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Visual automation workflow builder using drag-and-drop interface for creating automation flows by connecting nodes. Built with Next.js App Router, ReactFlow (@xyflow/react), and MongoDB.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run start    # Start production server (after build)
npm run lint     # ESLint (next/core-web-vitals + next/typescript)
npm test         # Run Jest tests
npm test -- path/to/test  # Run single test file
```

Requires Node.js 22 (use `nvm use`). Requires MongoDB running locally or configure `MONGODB_URI` in `.env.local`.

## Architecture

### Flow Structure
- `src/app/page.tsx` - Entry point, wraps app in ReactFlowProvider, DnDProvider, and ThemeProvider
- `src/app/components/AutomationBuilder.tsx` - Main canvas component, manages nodes/edges state, handles drag-drop, auto-save
- `src/app/components/Sidebar.tsx` - Draggable node palette
- `src/app/components/Navbar.tsx` - Top navigation with save, auto-save toggle, workflow selector, export/import, dark mode toggle

### Contexts
- `src/app/contexts/DnDContext.tsx` - Tracks which node type is being dragged
- `src/app/contexts/ThemeContext.tsx` - Dark mode state, applies `.dark` class to document root

### Node System
- Custom node types in `src/app/components/nodes/`: StartNode, EndNode, DefaultNode, EmailNode, DelayNode
- Node types registered in `AutomationBuilder.tsx` via `nodeTypes` object
- `NodeEditModal.tsx` - Modal for editing node properties on drop or click

### Database & API
- MongoDB with Mongoose (`src/lib/mongodb.ts` - connection with caching for dev hot reload)
- Schema in `src/models/Automation.ts` - stores name, description, nodes[], edges[]
- REST API:
  - `GET/POST /api/automations` - List all / Create new
  - `GET/PUT/DELETE /api/automations/[id]` - Single automation CRUD
- Legacy endpoint: `src/app/api/automation/route.ts` (initial static data)

### Data Flow
1. User creates new workflow via Navbar → CreateAutomationModal → POST /api/automations
2. AutomationBuilder loads workflow by ID from `/api/automations/[id]`
3. User drags node from Sidebar → DnDContext stores type → NodeEditModal opens on drop
4. Edges created by connecting node handles
5. Save button or auto-save triggers PUT to `/api/automations/[id]`
6. Export downloads workflow as JSON; Import loads JSON file into canvas

### Keyboard Shortcuts
All shortcuts use Ctrl (Windows/Linux) or Cmd (Mac):
- **Ctrl+A** - Add Start node
- **Ctrl+B** - Add End node
- **Ctrl+E** - Add Email node
- **Ctrl+D** - Add Delay node
- **Ctrl+S** - Save workflow
- **Ctrl+N** - New workflow
- **Ctrl+O** - Export workflow
- **Ctrl+I** - Import workflow
- **Ctrl+K** - Toggle dark mode
- **Ctrl+J** - Toggle auto-save
