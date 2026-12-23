"use client";

import { useState, useTransition } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import {
  IoTextOutline,
  IoDocumentTextOutline,
  IoChatboxEllipsesOutline,
  IoListOutline,
  IoImageOutline,
  IoVideocamOutline,
  IoLinkOutline,
  IoSaveOutline,
} from "react-icons/io5";
import { BiHeading } from "react-icons/bi";
import { saveBlocks } from "@/app/_lib/block-actions";
import SortableBlock from "../_components/SortableBlock";
import toast from "react-hot-toast";

const BLOCK_OPTIONS = [
  { type: "heading", label: "Heading", icon: <BiHeading /> },
  { type: "subheading", label: "Subheading", icon: <IoTextOutline /> },
  { type: "paragraph", label: "Paragraph", icon: <IoDocumentTextOutline /> },
  { type: "quote", label: "Quote", icon: <IoChatboxEllipsesOutline /> },
  { type: "list", label: "List", icon: <IoListOutline /> },
  { type: "image", label: "Image", icon: <IoImageOutline /> },
  { type: "video", label: "Video", icon: <IoVideocamOutline /> },
  { type: "link", label: "Link", icon: <IoLinkOutline /> },
];

function emptyContent(type) {
  switch (type) {
    case "heading":
    case "subheading":
    case "paragraph":
    case "quote":
      return { text: "" };
    case "list":
      return { style: "bullet", items: [""] };
    case "image":
      return {
        url: "",
        publicId: "",
        resourceType: "image",
        alt: "",
        caption: "",
      };
    case "video":
      return {
        url: "",
        publicId: "",
        resourceType: "video",
        provider: "cloudinary",
      };
    case "link":
      return { url: "", label: "", external: true };
    default:
      return {};
  }
}

function tempId() {
  return `tmp_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

function BlockEditor({ projectId, slug, initialBlocks = [] }) {
  const [blocks, setBlocks] = useState(
    initialBlocks.map((b) => ({ ...b, _key: b.id }))
  );
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isPending, startTransition] = useTransition();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  function addBlock(type) {
    setBlocks((prev) => [
      ...prev,
      { _key: tempId(), type, content: emptyContent(type) },
    ]);
    setHasUnsavedChanges(true);
  }

  function updateBlockContent(key, newContent) {
    setBlocks((prev) =>
      prev.map((b) => (b._key === key ? { ...b, content: newContent } : b))
    );
    setHasUnsavedChanges(true);
  }

  function removeBlock(key) {
    setBlocks((prev) => prev.filter((b) => b._key !== key));
    setHasUnsavedChanges(true);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setBlocks((prev) => {
      const oldIndex = prev.findIndex((b) => b._key === active.id);
      const newIndex = prev.findIndex((b) => b._key === over.id);
      return arrayMove(prev, oldIndex, newIndex);
    });
    setHasUnsavedChanges(true);
  }

  function handleSave() {
    startTransition(async () => {
      const payload = blocks.map(({ _key, ...rest }) => rest);
      const result = await saveBlocks(projectId, slug, payload);

      if (result.success) {
        if (Array.isArray(result.blocks)) {
          setBlocks(result.blocks.map((b) => ({ ...b, _key: b.id })));
        }
        setHasUnsavedChanges(false);
        toast.success("Case study blocks saved");
      } else {
        toast.error(result.error || "Failed to save blocks");
      }
    });
  }

  return (
    <div className="block-editor">
      <div className="block-editor__header">
        <div>
          <div className="block-editor__title-row">
            <h3>Case Study Blocks</h3>
            <span className="bento-card__count">
              {blocks.length} {blocks.length === 1 ? "block" : "blocks"}
            </span>
            {hasUnsavedChanges && (
              <span className="unsaved-pill">Unsaved changes</span>
            )}
          </div>
          <p className="bento-card__sub">
            Add sections below and drag to reorder the story flow.
          </p>
        </div>

        <button
          type="button"
          className="btn-dashboard-primary btn-dashboard-accent small"
          onClick={handleSave}
          disabled={isPending}
        >
          <IoSaveOutline />
          <span>{isPending ? "Saving..." : "Save Blocks"}</span>
        </button>
      </div>

      <div className="block-editor-toolbar">
        {BLOCK_OPTIONS.map((opt) => (
          <button
            key={opt.type}
            type="button"
            className="btn-dashboard-secondary small"
            onClick={() => addBlock(opt.type)}
          >
            {opt.icon}
            <span>+ {opt.label}</span>
          </button>
        ))}
      </div>

      <DndContext
        id="block-editor-dnd"
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={blocks.map((b) => b._key)}
          strategy={verticalListSortingStrategy}
        >
          <div className="block-list">
            {blocks.map((block, idx) => (
              <SortableBlock
                key={block._key}
                index={idx}
                block={block}
                onChange={(content) => updateBlockContent(block._key, content)}
                onRemove={() => removeBlock(block._key)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {blocks.length === 0 && (
        <div className="block-editor-empty">
          <p>No blocks yet — choose a block type above to start building this case study.</p>
        </div>
      )}

      {blocks.length > 0 && (
        <div className="block-editor__footer">
          <span className="block-editor__footer-hint">
            {hasUnsavedChanges
              ? "You have unsaved edits."
              : "All block changes are saved."}
          </span>
          <button
            type="button"
            className="btn-dashboard-primary btn-dashboard-accent"
            onClick={handleSave}
            disabled={isPending}
          >
            <IoSaveOutline />
            <span>{isPending ? "Saving..." : "Save Blocks"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default BlockEditor;
