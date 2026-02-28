import { Handle, Node, NodeProps, Position } from "@xyflow/react";
import { memo } from "react";

type EmailNodeType = Node<{ label: string; email?: string }, "string">;

const EmailNode = ({ data, selected }: NodeProps<EmailNodeType>) => {
  return (
    <div className={`custom-node email-node${selected ? " selected" : ""}`}>
      <Handle type="target" position={Position.Left} />
      <div>
        <strong>{data.label}</strong>
        {data.email && <span className="node-detail">{data.email}</span>}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

export default memo(EmailNode);
