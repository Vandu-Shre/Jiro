import mongoose, { Schema, Document } from "mongoose";

export interface INode {
  id: string;
  type?: string;
  position: {
    x: number;
    y: number;
  };
  data: {
    name?: string;
    label: string;
    [key: string]: unknown;
  };
}

export interface IEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface IAutomation extends Document {
  name: string;
  description?: string;
  nodes: INode[];
  edges: IEdge[];
  createdAt: Date;
  updatedAt: Date;
}

const NodeSchema = new Schema<INode>(
  {
    id: { type: String, required: true },
    type: { type: String },
    position: {
      x: { type: Number, required: true },
      y: { type: Number, required: true },
    },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { _id: false }
);

const EdgeSchema = new Schema<IEdge>(
  {
    id: { type: String, required: true },
    source: { type: String, required: true },
    target: { type: String, required: true },
    sourceHandle: { type: String },
    targetHandle: { type: String },
  },
  { _id: false }
);

const AutomationSchema = new Schema<IAutomation>(
  {
    name: { type: String, required: true },
    description: { type: String },
    nodes: { type: [NodeSchema], default: [] },
    edges: { type: [EdgeSchema], default: [] },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Automation ||
  mongoose.model<IAutomation>("Automation", AutomationSchema);
