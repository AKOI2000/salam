import Image from "next/image";
import VideoSequence from "../_components/VideoSequence";
import { isSafeLinkUrl } from "../_lib/helpers";
import { getOptimizedCloudinaryImage } from "../_lib/cloudinaryMedia";

function BlockRenderer({ blocks = [] }) {
  const groups = groupMediaBlocks(blocks);

  return (
    <div className="block-renderer">
      {groups.map((group, i) => {
        if (group.type === "image-group") {
          return (
            <div className="cs-block cs-block--media" key={`img-grp-${i}`}>
              <div
                className="block-image-group"
                data-count={group.blocks.length}
              >
                {group.blocks.map((block) => (
                  <BlockImage key={block.id} block={block} />
                ))}
              </div>
            </div>
          );
        }

        if (group.type === "video-group") {
          return (
            <div className="cs-block cs-block--media" key={`vid-grp-${i}`}>
              <VideoSequence blocks={group.blocks} />
            </div>
          );
        }

        return <BlockItem key={group.block.id} block={group.block} />;
      })}
    </div>
  );
}

/**
 * Bundles consecutive "image" blocks into image-groups AND consecutive "video"
 * blocks into video-groups so multi-reel vertical projects form tight bento layouts.
 */
function groupMediaBlocks(blocks) {
  const groups = [];

  for (const block of blocks) {
    const lastGroup = groups[groups.length - 1];

    if (block.type === "image") {
      if (lastGroup?.type === "image-group") {
        lastGroup.blocks.push(block);
      } else {
        groups.push({ type: "image-group", blocks: [block] });
      }
    } else if (block.type === "video") {
      if (lastGroup?.type === "video-group") {
        lastGroup.blocks.push(block);
      } else {
        groups.push({ type: "video-group", blocks: [block] });
      }
    } else {
      groups.push({ type: "single", block });
    }
  }

  return groups;
}

function BlockImage({ block }) {
  const { content } = block;
  if (!content?.url) return null;

  const optimizedUrl = getOptimizedCloudinaryImage(content.url, { width: 1440 });

  return (
    <figure className="block-image">
      <div className="block-image__frame">
        <Image
          src={optimizedUrl}
          alt={content.alt || ""}
          width={1600}
          height={1000}
          unoptimized={
            typeof optimizedUrl === "string" &&
            optimizedUrl.includes("res.cloudinary.com")
          }
          className="block-image-el"
        />
      </div>
      {content.caption && <figcaption>{content.caption}</figcaption>}
    </figure>
  );
}

function BlockItem({ block }) {
  const { type, content } = block;
  if (!content) return null;

  switch (type) {
    case "heading":
      return (
        <div className="cs-block cs-block--prose">
          <h2 className="block-heading">{content.text}</h2>
        </div>
      );

    case "subheading":
      return (
        <div className="cs-block cs-block--prose">
          <h3 className="block-subheading">{content.text}</h3>
        </div>
      );

    case "paragraph":
      return (
        <div className="cs-block cs-block--prose">
          <p className="block-paragraph">{content.text}</p>
        </div>
      );

    case "quote":
      return (
        <div className="cs-block cs-block--prose">
          <blockquote className="block-quote">{content.text}</blockquote>
        </div>
      );

    case "list": {
      const items = Array.isArray(content.items) ? content.items : [];
      return (
        <div className="cs-block cs-block--prose">
          {content.style === "numbered" ? (
            <ol className="block-list block-list--ordered">
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          ) : (
            <ul className="block-list">
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      );
    }

    case "link": {
      if (!isSafeLinkUrl(content.url)) return null;
      return (
        <div className="cs-block cs-block--prose">
          <a
            href={content.url}
            className="block-link"
            target={content.external ? "_blank" : undefined}
            rel={content.external ? "noopener noreferrer" : undefined}
            data-cursor-grow
          >
            <span>{content.label}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      );
    }

    default:
      return null;
  }
}

export default BlockRenderer;
