"use client";

import type { PersonalInfo } from "@/types/resume";
import SectionCard from "@/components/ui/SectionCard";
import InputField from "@/components/ui/InputField";
import TextAreaField from "@/components/ui/TextAreaField";

interface PersonalInfoProps {
  data: PersonalInfo;
  onUpdate: (field: keyof PersonalInfo, value: string) => void;
}

export default function PersonalInfoSection({
  data,
  onUpdate,
}: PersonalInfoProps) {
  return (
    <SectionCard title="Personal Information" icon="👤" defaultOpen={true}>
      <div className="flex flex-col gap-5">
        <InputField
          id="personal-name"
          label="Full Name"
          value={data.name}
          onChange={(v) => onUpdate("name", v)}
          placeholder="John Doe"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            id="personal-email"
            label="Email"
            type="email"
            value={data.email}
            onChange={(v) => onUpdate("email", v)}
            placeholder="john@example.com"
          />
          <InputField
            id="personal-phone"
            label="Phone"
            type="tel"
            value={data.phone}
            onChange={(v) => onUpdate("phone", v)}
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <InputField
          id="personal-location"
          label="Location"
          value={data.location}
          onChange={(v) => onUpdate("location", v)}
          placeholder="San Francisco, CA"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            id="personal-linkedin"
            label="LinkedIn"
            value={data.linkedin}
            onChange={(v) => onUpdate("linkedin", v)}
            placeholder="linkedin.com/in/johndoe"
          />
          <InputField
            id="personal-website"
            label="Website"
            value={data.website}
            onChange={(v) => onUpdate("website", v)}
            placeholder="johndoe.com"
          />
        </div>
        <TextAreaField
          id="personal-summary"
          label="Professional Summary"
          value={data.summary}
          onChange={(v) => onUpdate("summary", v)}
          placeholder="A brief summary of your professional background and key strengths..."
          rows={3}
        />
      </div>
    </SectionCard>
  );
}
