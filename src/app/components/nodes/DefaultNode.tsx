import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { memo } from "react";

type DefaultNodeType = Node<{ label: string }, "string">;

const DefaultNode = ({ data, selected }: NodeProps<DefaultNodeType>) => {
  return (
    <div className={`custom-node default-node${selected ? " selected" : ""}`}>
      <Handle type="target" position={Position.Left} />
      <div>
        <strong>{data.label}</strong>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

export default memo(DefaultNode);
