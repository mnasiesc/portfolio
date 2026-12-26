"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronRight, Download, FileText, X } from "lucide-react";

const groups = [
  {
    name: "AWS Certificates",
    description: "AWS course completion certificates",
    courses: [
      { file: "introduction_to_RDS", title: "Introduction to Amazon RDS (Linux)" },
      { file: "Building_your_first_Amazon_VPC", title: "Building Your First Amazon VPC" },
      { file: "Introduction_to_EC2", title: "Introduction to Amazon EC2" },
      { file: "Introduction_to_S3", title: "Introduction to Amazon S3" },
    ],
  },
];

export function Certificates() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [course, select] = useState<(typeof groups)[number]["courses"][number]>();

  return (
    <section id="certificates" className="dashboard-bay work-panel-content" aria-labelledby="cert-heading">
      <div className="work-section-heading">
        <h2 id="cert-heading">Certificates</h2>
      </div>
      {groups.map(({ name, description, courses }) => (
        <details key={name}>
          <summary>
            <ChevronRight size={16} />
            {name}
            <span className="panel-count">{String(courses.length).padStart(2, "0")}</span>
          </summary>
          <p className="mb-3 text-sm text-muted-foreground">{description}</p>
          {courses.map((item) => (
            <button key={item.file} aria-haspopup="dialog" onClick={() => {
              select(item);
              dialog.current?.showModal();
            }}>
              <FileText size={16} />
              {item.title}
              <span>View</span>
            </button>
          ))}
        </details>
      ))}
      <dialog
        ref={dialog}
        aria-labelledby="cert-title"
        onClose={() => select(undefined)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <h3 id="cert-title">{course?.title}</h3>
            <button aria-label="Close certificate" onClick={() => dialog.current?.close()}>
              <X size={20} />
            </button>
          </header>
          {course && (
            <>
              <Image unoptimized width={1800} height={1391}
                src={`/certificates/${course.file}.png`}
                alt={`AWS completion certificate for ${course.title}`} />
              <a download href={`/generated-content/${course.file}.pdf`}>
                <Download size={15} /> Download PDF
              </a>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
