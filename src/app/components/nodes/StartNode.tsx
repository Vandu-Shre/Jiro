import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { memo } from "react";

type StartNodeType = Node<{ label: string }, "string">;

const StartNode = ({ data, selected }: NodeProps<StartNodeType>) => {
  return (
    <div className={`custom-node start-node${selected ? " selected" : ""}`}>
      <div>
        <strong>{data.label}</strong>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

export default memo(StartNode);
