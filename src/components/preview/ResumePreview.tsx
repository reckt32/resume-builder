import { memo } from "react";
import type { ResumeData } from "@/types/resume";
import PreviewHeader from "@/components/preview/PreviewHeader";
import PreviewExperience from "@/components/preview/PreviewExperience";
import PreviewEducation from "@/components/preview/PreviewEducation";
import PreviewSkills from "@/components/preview/PreviewSkills";
import PreviewProjects from "@/components/preview/PreviewProjects";

interface ResumePreviewProps {
  data: ResumeData;
}

function ResumePreviewInner({ data }: ResumePreviewProps) {
  const isEmpty =
    !data.personal.name &&
    data.experience.length === 0 &&
    data.education.length === 0 &&
    data.skills.length === 0 &&
    data.projects.length === 0;

  return (
    <div
      id="resume-preview"
      className="resume-page mx-auto bg-white shadow-2xl"
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: "16mm 18mm",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {isEmpty ? (
        <div className="flex h-full min-h-[260mm] flex-col items-center justify-center text-center">
          <div className="mb-4 text-5xl opacity-20">📄</div>
          <p className="text-sm text-slate-400">
            Start typing to see your resume come to life
          </p>
        </div>
      ) : (
        <>
          <PreviewHeader personal={data.personal} />
          <PreviewExperience items={data.experience} />
          <PreviewEducation items={data.education} />
          <PreviewSkills items={data.skills} />
          <PreviewProjects items={data.projects} />
        </>
      )}
    </div>
  );
}

const ResumePreview = memo(ResumePreviewInner);
export default ResumePreview;
