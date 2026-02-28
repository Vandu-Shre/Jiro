# Senior Full-Stack Developer - Technical Challenge

## 🎯 Overview

This challenge involves building a **visual automation workflow builder** where users can create automation flows by connecting nodes (actions) together using a drag-and-drop interface.

Think of it as a simplified version of tools like n8n, where each node represents an action and edges define the flow between actions.

## 🚀 Tech Stack

This starter project includes:

- **[Next.js](https://nextjs.org/docs)** - React framework with App Router
- **[ReactFlow](https://reactflow.dev/learn)** - Visual node-based editor
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **CSS** - Styling (keep it simple, or use your preferred solution)
- **[Jest](https://jestjs.io/)** - Testing framework

**Feel free to add any libraries you need** - just document your reasoning for the choices you make.

## 📋 Challenge Requirements

### Frontend Tasks

#### 1. Node Creation & Editing
- [X] Create a modal that allows users to edit node properties (at minimum: node name/label)
- [X] The modal should open when:
  - A new node is dropped onto the canvas
  - An existing node is clicked/double-clicked
- [X] Ensure the changes persist in the workflow state

#### 2. UI/UX Enhancement
- [X] Improve the overall visual design and user experience
- [X] Consider: color scheme, spacing, typography, node styling, controls placement
- [X] Make it intuitive and pleasant to use

### Backend Tasks

#### 3. Data Persistence
- [X] Choose and set up a database (PostgreSQL or MongoDB recommended)
- [X] Design a schema for storing automation workflows
- [X] Consider what data needs to be persisted: workflows, nodes, edges, metadata

#### 4. CRUD API
- [X] Implement API endpoints for automation workflows:
  - `GET /api/automations` - Get all workflows
  - `POST /api/automations` - Create new workflow
  - `GET /api/automations/:id` - Retrieve workflow
  - `PUT /api/automations/:id` - Update workflow
  - `DELETE /api/automations/:id` - Delete workflow

### Bonus: Be Creative! 🎨

Add features that showcase your skills and thinking:
- [X] Different node types (email, webhook, delay, condition, etc.)
- [X] Export/import workflows
- [X] Dark mode
- [X] Keyboard shortcuts
- Workflow validation (detect cycles, orphaned nodes)
- Undo/redo functionality
- Workflow templates or examples
- Or anything else you think would be valuable!

## ⚙️ Getting Started

### Prerequisites
- Node.js 22 (use `nvm use` to switch to the correct version)
- Database (PostgreSQL/MongoDB) - you can use Docker or a cloud service

### Installation

```bash
nvm use
npm i
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📝 What We're Looking For

**We're not expecting perfection!** This is about understanding your approach to software development and how you communicate in an asynchronous environment.

### Code Quality
- **Clean, readable code** with consistent style
- **Proper separation of concerns** (components, services, utilities)
- **Type safety** - leverage TypeScript effectively
- **Error handling** - both client and server-side
- **Sensible abstractions** - neither over-engineered nor overly simplistic

### Testing
- **Strategic testing** - focus on critical paths
- Unit tests for business logic
- Integration tests for API endpoints (optional but appreciated)
- If you don't have time for tests, **document your testing strategy**:
  - What would you test?
  - What testing approach would you take?
  - Where are the critical test areas?

### Documentation
- **Code comments** where the intent isn't obvious
- **README updates** if you add new setup steps
- **Architecture decisions** - explain your database schema, API design choices
- **Trade-offs** - what would you do differently with more time?

### UI/UX
- **Functional and intuitive** interface
- **Responsive** to different screen sizes (at least desktop)
- **Visual polish** - doesn't need to be fancy, but should be thoughtful

## 📤 Submission Guidelines

### Time Expectations
Spend **4-8 hours** on this challenge. We respect your time - if something isn't finished, that's completely fine! Just document what you would have done.

### What to Submit

1. **Code**: Push your solution to a Git repository (GitHub, GitLab, etc.)
2. **Documentation**: Update this README with:
   - Setup instructions (especially for database)
   - Architecture decisions and trade-offs
   - What you'd improve with more time
   - Testing strategy (if tests aren't included)
3. **Database**: Include schema/migrations or a setup script (if needed)
4. **Environment**: Provide `.env.example` file with required variables (if needed)

### How to Submit

1. **Create a private repository** with the shared code as your initial commit
2. **Commit your changes** as you would in a professional environment (meaningful commit messages, logical grouping, etc.)
3. **Share the repository** with `adrien.fischer@otera.ai`

### Evaluation Criteria

We'll assess your submission based on:

- Code Quality
- Functionality
- Full-Stack Skills
- Communication
- Testing

## 💡 Tips & Hints

- **Start simple** - get the core functionality working first, then enhance
- **Document as you go** - note your decisions and trade-offs
- **Don't over-engineer** - we value pragmatic solutions
- **Use AI tools** if you want - just be ready to discuss your choices
- **Ask questions** if requirements are unclear (in real work, you would!)

## 🤔 Questions?

If you have questions about the requirements or run into issues with the starter code, please reach out. We want you to succeed!

> **Have fun building!** We're excited to see your approach and creativity. 🚀

---
# Developer response
---

## Screenshots

- Dark Mode
![Dark Mode](./assets/dark_mode.png)
- The buttons in the top bar are in the order (left to right) as follows
  - Create new workflow
  - Dropdown to select existing workflow
  - Save current workflow
  - Auto save toggle
  - Export current workflow
  - Import a workflow
- The buttons in the sidebar are in the order (top to bottom) as follows
  - Start: only 1 output handle
  - Default: two handles
  - Delay: two handles with delay timer entry option
  - Email: two handles with email address entry option
  - Delete: only 1 input handle
- Light Mode
![Light Mode](./assets/light_mode.png)
- Edit Node Modal
![Node Modal](./assets/node_modal.png)
- Getting Started Modal
![Getting started Modal](./assets/get_started_modal.png)

## Additional Setup

- Setup a MongoDB database locally or on the cloud. I used MongoDB cloud with the free tier of 512MB for this demo purpose. The URL for the MongoDB instance must be set in `.env.local` as referenced in `.env.example`.
- Run `npm run dev` for local execution. 

## Remaining Bonus Tasks

- Orphan detection could be implemented easily by checking if a node appears in none of the edges.
- Cycle detection could be implemented by traversing all possible paths from the beginning with a visited flag (set on first visit). Encountering a visited flag in any path during traversal would indicate a cycle.
- Undo/Redo functionality can be implemented with stacks. An undo and redo operation would be a peek operation on the stack. A change during this would essentially result in equivalent pops and a new push to the stack.
- Currently existing templates can be loaded but are not created as a new workflow. Creating a new workflow from old workflows would be equivalent to the template feature.

## Testing Strategy

- The ideal test strategy would be to test every feature on changes. This would include running all tests as part of a single test command. With the current changes, verification would include manually testing:
  - Create new workflow
  - Add a node to the workflow
  - Load existing workflow
  - Export workflow
  - Import workflow
  - Save modified workflow
  - Auto-save modified workflow
  - Toggle for dark mode
  - Check each node inclusion and integration into workflow
  - Check if all key bindings are working
- Since every change would result in increased time for manual tests, automated tests using Jest + React Testing Library would be an ideal solution. E2E tests can be implemented using Playwright. API testing for backend integration also needs to be implemented.


## Architecture Decisions

- MongoDB was chosen over Postgres as the dynamic structure of a workflow can be better stored in a single JSON object with all nodes and edges together. It also aligns with the primary requirements of reading and writing workflows as a whole compared to individual parts of the workflow. For a Postgres implementation, 3 tables would have to be created (Workflow, Edges and Nodes) to hold workflows. The details would be as follows
  - Workflow: Id (Primary Key) and Name 
  - Edges: Id (Primary Key), Start Node (Foreign key of Nodes), End Node (Foreign key of Nodes) and Workflow Id (Foreign key for Workflow)
  - Nodes: Id (Primary Key) and details (like delay timer, email address)
    - Can be broken into seperate tables again for different users based on node type but would increase joins. 
- With more time, the following could also have been implemented:
  - Denote the directions of the edges explicitly. 
  - Define an explicit input and output handle in the UI for each node. 
  - Adding a repository of nodes to allow users to search for and import a node. 
  - Allowing clients to bring their own node by specifying details of an operation
- Since the use cases were simple, most of the buttons in the UI could fit in a top navbar and sidebar without needing to hide anything. This would not be ideal in a real environment, as there would be many more features and would require UX research and design.

## Keyboard Shortcuts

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

## AI Tool Usage

- Claude Code was used in the development and it took approximately 5 to 8 hours (on and off). 
- Details are available in the `CLAUDE.md` file.