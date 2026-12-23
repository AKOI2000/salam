"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { MdDragIndicator, MdDelete } from "react-icons/md";
import BlockContentEditor from "./BlockContentEditor";

function SortableBlock({ block, index = 0, onChange, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block._key });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.55 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="block-item">
      <div className="block-item-header">
        <button
          type="button"
          className="drag-handle"
          title="Drag to reorder"
          aria-label="Drag to reorder block"
          {...attributes}
          {...listeners}
        >
          <MdDragIndicator />
        </button>
        <span className="block-index">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="block-type-label">{block.type}</span>
        <button
          type="button"
          className="block-remove"
          onClick={onRemove}
          title="Remove block"
          aria-label={`Remove ${block.type} block`}
        >
          <MdDelete />
        </button>
      </div>

      <BlockContentEditor
        type={block.type}
        content={block.content}
        onChange={onChange}
      />
    </div>
  );
}

export default SortableBlock;
