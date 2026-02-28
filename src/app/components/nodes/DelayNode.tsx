import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { memo } from "react";

type DelayNodeType = Node<{ label: string; delay?: number }, "string">;

const DelayNode = ({ data, selected }: NodeProps<DelayNodeType>) => {
  return (
    <div className={`custom-node delay-node${selected ? " selected" : ""}`}>
      <Handle type="target" position={Position.Left} />
      <div>
        <strong>{data.label}</strong>
        {data.delay && <span className="node-detail">{data.delay}ms</span>}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

export default memo(DelayNode);
