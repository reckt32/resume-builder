"use client";

import { useState, useEffect, useCallback } from "react";
import type {
  ResumeData,
  PersonalInfo,
  Experience,
  Education,
  SkillGroup,
  Project,
} from "@/types/resume";
import { defaultResume } from "@/lib/defaults";

const STORAGE_KEY = "resume-builder-data";

function loadFromStorage(): ResumeData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ResumeData;
  } catch {
    return null;
  }
}

function saveToStorage(data: ResumeData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* quota exceeded — silently fail */
  }
}

export function useResumeStore() {
  const [data, setData] = useState<ResumeData>(defaultResume);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadFromStorage();
    if (stored) {
      setData(stored);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveToStorage(data);
    }
  }, [data, hydrated]);

  const updatePersonal = useCallback(
    (field: keyof PersonalInfo, value: string) => {
      setData((prev) => ({
        ...prev,
        personal: { ...prev.personal, [field]: value },
      }));
    },
    []
  );

  const addExperience = useCallback(() => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      current: false,
      bullets: [""],
    };
    setData((prev) => ({
      ...prev,
      experience: [...prev.experience, newExp],
    }));
  }, []);

  const updateExperience = useCallback(
    (id: string, updates: Partial<Omit<Experience, "id">>) => {
      setData((prev) => ({
        ...prev,
        experience: prev.experience.map((exp) =>
          exp.id === id ? { ...exp, ...updates } : exp
        ),
      }));
    },
    []
  );

  const removeExperience = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  }, []);

  const reorderExperience = useCallback((reordered: Experience[]) => {
    setData((prev) => ({ ...prev, experience: reordered }));
  }, []);

  const addEducation = useCallback(() => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
    };
    setData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  }, []);

  const updateEducation = useCallback(
    (id: string, updates: Partial<Omit<Education, "id">>) => {
      setData((prev) => ({
        ...prev,
        education: prev.education.map((edu) =>
          edu.id === id ? { ...edu, ...updates } : edu
        ),
      }));
    },
    []
  );

  const removeEducation = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  }, []);

  const addSkillGroup = useCallback(() => {
    const newGroup: SkillGroup = {
      id: crypto.randomUUID(),
      category: "",
      items: [],
    };
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, newGroup],
    }));
  }, []);

  const updateSkillGroup = useCallback(
    (id: string, updates: Partial<Omit<SkillGroup, "id">>) => {
      setData((prev) => ({
        ...prev,
        skills: prev.skills.map((sg) =>
          sg.id === id ? { ...sg, ...updates } : sg
        ),
      }));
    },
    []
  );

  const removeSkillGroup = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((sg) => sg.id !== id),
    }));
  }, []);

  const addProject = useCallback(() => {
    const newProj: Project = {
      id: crypto.randomUUID(),
      name: "",
      description: "",
      tech: [],
    };
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProj],
    }));
  }, []);

  const updateProject = useCallback(
    (id: string, updates: Partial<Omit<Project, "id">>) => {
      setData((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
      }));
    },
    []
  );

  const removeProject = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const resetToDefault = useCallback(() => {
    setData(defaultResume);
  }, []);

  const exportJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resume-${data.personal.name || "untitled"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  return {
    data,
    hydrated,
    updatePersonal,
    addExperience,
    updateExperience,
    removeExperience,
    reorderExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkillGroup,
    updateSkillGroup,
    removeSkillGroup,
    addProject,
    updateProject,
    removeProject,
    resetToDefault,
    exportJSON,
  };
}
