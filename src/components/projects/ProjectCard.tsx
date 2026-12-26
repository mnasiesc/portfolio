// ─── ProjectCard — Server Component ──────────────────────────────────────────
// Renders a single project grid card.
//
// This is a Server Component: it receives data via props and produces HTML.
// It has NO interactivity — clicking the card is handled by the parent
// ProjectsSection, which is a Client Component that owns the modal state.
//
// Why separate card from modal?
//   The card is pure display (can stay server-side, fast).
//   The modal requires state (must be client-side).
//   Keeping them separate means we minimise the client JS bundle.
//
// Props contract: accepts a Project and an onSelect callback.
// onSelect is a function that, when called, tells the parent "open the modal
// for this project". This is the React equivalent of:
//   card.addEventListener('click', () => openModal(projectData))
// ─────────────────────────────────────────────────────────────────────────────

import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  labels: {
    projectMore: string;
    projectCardAriaPrefix: string;
    projectStatuses: Record<Project["status"], string>;
  };
  // onSelect: a callback passed DOWN from the parent (ProjectsSection).
  // When the user clicks, we call onSelect() and the parent handles
  // which modal to open. The card itself has no idea modals exist.
  onSelect: () => void;
}

export function ProjectCard({ project, onSelect, labels }: ProjectCardProps) {


  return (
    // Each card is a button so keyboard navigation works out of the box.
    // Pressing Tab to focus and Enter/Space to "click" works automatically.
    <button
      onClick={onSelect}
      className="project-instrument group w-full text-left cursor-pointer"
      aria-label={`${labels.projectCardAriaPrefix} ${project.title}`}
    >
      <article className="project-instrument-body">

        <p className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </p>
        <h3 className="project-title">
          {project.title}
        </h3>

        {/* ── Short description ── */}
        <p className="project-description">
          {project.description}
        </p>

        <span className="project-detail-link">{labels.projectMore} ↗</span>
      </article>
    </button>
  );
}
