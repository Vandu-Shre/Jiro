import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { memo } from "react";

type EndNodeType = Node<{ label: string }, "string">;

const EndNode = ({ data, selected }: NodeProps<EndNodeType>) => {
  return (
    <div className={`custom-node end-node${selected ? " selected" : ""}`}>
      <Handle type="target" position={Position.Left} />
      <div>
        <strong>{data.label}</strong>
      </div>
    </div>
  );
};

export default memo(EndNode);
