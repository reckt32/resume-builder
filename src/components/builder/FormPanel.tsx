"use client";

import type { useResumeStore } from "@/hooks/useResumeStore";
import PersonalInfoSection from "@/components/builder/sections/PersonalInfo";
import ExperienceSection from "@/components/builder/sections/ExperienceSection";
import EducationSection from "@/components/builder/sections/EducationSection";
import SkillsSection from "@/components/builder/sections/SkillsSection";
import ProjectsSection from "@/components/builder/sections/ProjectsSection";

type StoreReturn = ReturnType<typeof useResumeStore>;

interface FormPanelProps {
  store: StoreReturn;
}

export default function FormPanel({ store }: FormPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <PersonalInfoSection
        data={store.data.personal}
        onUpdate={store.updatePersonal}
      />
      <ExperienceSection
        items={store.data.experience}
        onAdd={store.addExperience}
        onUpdate={store.updateExperience}
        onRemove={store.removeExperience}
        onReorder={store.reorderExperience}
      />
      <EducationSection
        items={store.data.education}
        onAdd={store.addEducation}
        onUpdate={store.updateEducation}
        onRemove={store.removeEducation}
      />
      <SkillsSection
        items={store.data.skills}
        onAdd={store.addSkillGroup}
        onUpdate={store.updateSkillGroup}
        onRemove={store.removeSkillGroup}
      />
      <ProjectsSection
        items={store.data.projects}
        onAdd={store.addProject}
        onUpdate={store.updateProject}
        onRemove={store.removeProject}
      />
    </div>
  );
}
