"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, X, GripVertical, ChevronDown, ChevronUp, Link as LinkIcon } from "lucide-react";
import { ImageUpload } from "@/components/image-upload";
import type { CVData, Experience, Education, Project, Reference, Certification } from "@/types/cv";

interface CVEditorProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

export function CVEditor({ data, onChange }: CVEditorProps) {
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [draggedExpIndex, setDraggedExpIndex] = useState<number | null>(null);
  const [dragOverExpIndex, setDragOverExpIndex] = useState<number | null>(null);
  const [draggedEduIndex, setDraggedEduIndex] = useState<number | null>(null);
  const [dragOverEduIndex, setDragOverEduIndex] = useState<number | null>(null);

  const toggleSection = (section: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const updatePersonalInfo = (field: keyof CVData["personalInfo"], value: string | undefined) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value },
    });
  };

  // Experience functions
  const addExperience = () => {
    const newExperience: Experience = {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    onChange({ ...data, experience: [...data.experience, newExperience] });
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    onChange({
      ...data,
      experience: data.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  const removeExperience = (id: string) => {
    onChange({
      ...data,
      experience: data.experience.filter((exp) => exp.id !== id),
    });
  };

  const handleExpDragStart = (index: number) => {
    setDraggedExpIndex(index);
  };

  const handleExpDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedExpIndex !== null && draggedExpIndex !== index) {
      setDragOverExpIndex(index);
    }
  };

  const handleExpDrop = (dropIndex: number) => {
    if (draggedExpIndex === null || draggedExpIndex === dropIndex) {
      setDraggedExpIndex(null);
      setDragOverExpIndex(null);
      return;
    }

    const newExperience = [...data.experience];
    const [draggedItem] = newExperience.splice(draggedExpIndex, 1);
    newExperience.splice(dropIndex, 0, draggedItem);
    onChange({ ...data, experience: newExperience });
    setDraggedExpIndex(null);
    setDragOverExpIndex(null);
  };

  // Education functions
  const addEducation = () => {
    const newEducation: Education = {
      id: crypto.randomUUID(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
    };
    onChange({ ...data, education: [...data.education, newEducation] });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange({
      ...data,
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...data,
      education: data.education.filter((edu) => edu.id !== id),
    });
  };

  const handleEduDragStart = (index: number) => {
    setDraggedEduIndex(index);
  };

  const handleEduDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedEduIndex !== null && draggedEduIndex !== index) {
      setDragOverEduIndex(index);
    }
  };

  const handleEduDrop = (dropIndex: number) => {
    if (draggedEduIndex === null || draggedEduIndex === dropIndex) {
      setDraggedEduIndex(null);
      setDragOverEduIndex(null);
      return;
    }

    const newEducation = [...data.education];
    const [draggedItem] = newEducation.splice(draggedEduIndex, 1);
    newEducation.splice(dropIndex, 0, draggedItem);
    onChange({ ...data, education: newEducation });
    setDraggedEduIndex(null);
    setDragOverEduIndex(null);
  };

  // Skills functions
  const addSkill = (skill: string) => {
    if (skill.trim() && !data.skills.includes(skill.trim())) {
      onChange({ ...data, skills: [...data.skills, skill.trim()] });
    }
  };

  const removeSkill = (skill: string) => {
    onChange({ ...data, skills: data.skills.filter((s) => s !== skill) });
  };

  // Languages functions
  const addLanguage = (language: string) => {
    if (language.trim() && !data.languages.includes(language.trim())) {
      onChange({ ...data, languages: [...data.languages, language.trim()] });
    }
  };

  const removeLanguage = (language: string) => {
    onChange({ ...data, languages: data.languages.filter((l) => l !== language) });
  };

  // Projects functions
  const addProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: "",
      description: "",
      link: "",
    };
    onChange({ ...data, projects: [...data.projects, newProject] });
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    onChange({
      ...data,
      projects: data.projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      ),
    });
  };

  const removeProject = (id: string) => {
    onChange({
      ...data,
      projects: data.projects.filter((proj) => proj.id !== id),
    });
  };

  // Certifications functions
  const addCertification = () => {
    const newCert: Certification = {
      id: crypto.randomUUID(),
      name: "",
      issuer: "",
      date: "",
    };
    onChange({ ...data, certifications: [...data.certifications, newCert] });
  };

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    onChange({
      ...data,
      certifications: data.certifications.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      ),
    });
  };

  const removeCertification = (id: string) => {
    onChange({
      ...data,
      certifications: data.certifications.filter((cert) => cert.id !== id),
    });
  };

  // References functions
  const addReference = () => {
    const newRef: Reference = {
      id: crypto.randomUUID(),
      name: "",
      position: "",
      company: "",
      contact: "",
    };
    onChange({ ...data, references: [...data.references, newRef] });
  };

  const updateReference = (id: string, field: keyof Reference, value: string) => {
    onChange({
      ...data,
      references: data.references.map((ref) =>
        ref.id === id ? { ...ref, [field]: value } : ref
      ),
    });
  };

  const removeReference = (id: string) => {
    onChange({
      ...data,
      references: data.references.filter((ref) => ref.id !== id),
    });
  };

  return (
    <div className="space-y-4 p-6 overflow-y-auto h-full">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-1">Edit Your CV</h2>
        <p className="text-muted-foreground text-sm">
          Fill in your details. Drag items to reorder.
        </p>
      </div>

      {/* Personal Information */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3 cursor-pointer" onClick={() => toggleSection("personal")}>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base text-primary">Personal Information</CardTitle>
            {collapsedSections.personal ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </CardHeader>
        {!collapsedSections.personal && (
          <CardContent className="space-y-3 pt-0">
            {/* Profile Image */}
            <div className="flex items-center gap-4 mb-4">
              <ImageUpload
                value={data.personalInfo.profileImage}
                onChange={(value) => updatePersonalInfo("profileImage", value)}
              />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Profile Photo</p>
                <p className="text-xs">Upload a professional headshot</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <Label htmlFor="fullName" className="text-muted-foreground text-xs">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  value={data.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                  placeholder="John Doe"
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="title" className="text-muted-foreground text-xs">
                  Professional Title
                </Label>
                <Input
                  id="title"
                  value={data.personalInfo.title}
                  onChange={(e) => updatePersonalInfo("title", e.target.value)}
                  placeholder="Senior Software Engineer"
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-muted-foreground text-xs">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={data.personalInfo.email}
                  onChange={(e) => updatePersonalInfo("email", e.target.value)}
                  placeholder="john@example.com"
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-muted-foreground text-xs">
                  Phone
                </Label>
                <Input
                  id="phone"
                  value={data.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                  placeholder="+1 234 567 890"
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="location" className="text-muted-foreground text-xs">
                  Location
                </Label>
                <Input
                  id="location"
                  value={data.personalInfo.location}
                  onChange={(e) => updatePersonalInfo("location", e.target.value)}
                  placeholder="San Francisco, CA"
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
                />
              </div>
              <div>
                <Label htmlFor="linkedin" className="text-muted-foreground text-xs">
                  LinkedIn
                </Label>
                <Input
                  id="linkedin"
                  value={data.personalInfo.linkedin || ""}
                  onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
                  placeholder="linkedin.com/in/johndoe"
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
                />
              </div>
              <div>
                <Label htmlFor="website" className="text-muted-foreground text-xs">
                  Website
                </Label>
                <Input
                  id="website"
                  value={data.personalInfo.website || ""}
                  onChange={(e) => updatePersonalInfo("website", e.target.value)}
                  placeholder="johndoe.com"
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="summary" className="text-muted-foreground text-xs">
                  Professional Summary
                </Label>
                <Textarea
                  id="summary"
                  value={data.personalInfo.summary}
                  onChange={(e) => updatePersonalInfo("summary", e.target.value)}
                  placeholder="A brief summary of your professional background..."
                  rows={3}
                  className="mt-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground resize-none text-sm"
                />
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Experience */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle
              className="text-base text-primary cursor-pointer flex items-center gap-2"
              onClick={() => toggleSection("experience")}
            >
              Experience
              {collapsedSections.experience ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              )}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={addExperience}
              className="text-primary border-primary hover:bg-primary hover:text-primary-foreground h-7 text-xs"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add
            </Button>
          </div>
        </CardHeader>
        {!collapsedSections.experience && (
          <CardContent className="space-y-3 pt-0">
            {data.experience.length === 0 ? (
              <p className="text-muted-foreground text-xs text-center py-4">
                No experience added yet. Click &quot;Add&quot; to get started.
              </p>
            ) : (
              data.experience.map((exp, index) => (
                <div
                  key={exp.id}
                  draggable
                  onDragStart={() => handleExpDragStart(index)}
                  onDragOver={(e) => handleExpDragOver(e, index)}
                  onDragLeave={() => setDragOverExpIndex(null)}
                  onDrop={() => handleExpDrop(index)}
                  onDragEnd={() => {
                    setDraggedExpIndex(null);
                    setDragOverExpIndex(null);
                  }}
                  className={`rounded-lg border p-3 transition-all ${
                    draggedExpIndex === index
                      ? "opacity-50 border-primary"
                      : dragOverExpIndex === index
                      ? "border-2 border-dashed border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                      <span className="text-xs font-medium text-muted-foreground">
                        Position {index + 1}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeExperience(exp.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 h-6 w-6 p-0"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                      placeholder="Company"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                      placeholder="Position"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                      placeholder="Start Date"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={exp.endDate}
                      onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                      placeholder="End Date"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                      placeholder="Description..."
                      rows={2}
                      className="col-span-2 bg-secondary border-border text-foreground placeholder:text-muted-foreground resize-none text-sm"
                    />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        )}
      </Card>

      {/* Education */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle
              className="text-base text-primary cursor-pointer flex items-center gap-2"
              onClick={() => toggleSection("education")}
            >
              Education
              {collapsedSections.education ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              )}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={addEducation}
              className="text-primary border-primary hover:bg-primary hover:text-primary-foreground h-7 text-xs"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add
            </Button>
          </div>
        </CardHeader>
        {!collapsedSections.education && (
          <CardContent className="space-y-3 pt-0">
            {data.education.length === 0 ? (
              <p className="text-muted-foreground text-xs text-center py-4">
                No education added yet. Click &quot;Add&quot; to get started.
              </p>
            ) : (
              data.education.map((edu, index) => (
                <div
                  key={edu.id}
                  draggable
                  onDragStart={() => handleEduDragStart(index)}
                  onDragOver={(e) => handleEduDragOver(e, index)}
                  onDragLeave={() => setDragOverEduIndex(null)}
                  onDrop={() => handleEduDrop(index)}
                  onDragEnd={() => {
                    setDraggedEduIndex(null);
                    setDragOverEduIndex(null);
                  }}
                  className={`rounded-lg border p-3 transition-all ${
                    draggedEduIndex === index
                      ? "opacity-50 border-primary"
                      : dragOverEduIndex === index
                      ? "border-2 border-dashed border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                      <span className="text-xs font-medium text-muted-foreground">
                        Education {index + 1}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEducation(edu.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 h-6 w-6 p-0"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                      placeholder="Institution"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                      placeholder="Degree"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={edu.field}
                      onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                      placeholder="Field of Study"
                      className="col-span-2 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                      placeholder="Start Date"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={edu.endDate}
                      onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                      placeholder="End Date"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        )}
      </Card>

      {/* Skills */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3 cursor-pointer" onClick={() => toggleSection("skills")}>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base text-primary">Skills</CardTitle>
            {collapsedSections.skills ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </CardHeader>
        {!collapsedSections.skills && (
          <CardContent className="space-y-3 pt-0">
            <div className="flex gap-2">
              <Input
                placeholder="Add a skill..."
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addSkill(e.currentTarget.value);
                    e.currentTarget.value = "";
                  }
                }}
              />
              <Button
                variant="outline"
                size="icon"
                className="text-primary border-primary hover:bg-primary hover:text-primary-foreground shrink-0 h-8 w-8"
                onClick={(e) => {
                  const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                  addSkill(input.value);
                  input.value = "";
                }}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            {data.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {data.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-primary/20 text-primary border-primary/30 hover:bg-primary/30 cursor-pointer group text-xs"
                  >
                    {skill}
                    <X
                      className="h-3 w-3 ml-1 opacity-60 group-hover:opacity-100"
                      onClick={() => removeSkill(skill)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Languages */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3 cursor-pointer" onClick={() => toggleSection("languages")}>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base text-primary">Languages</CardTitle>
            {collapsedSections.languages ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </CardHeader>
        {!collapsedSections.languages && (
          <CardContent className="space-y-3 pt-0">
            <div className="flex gap-2">
              <Input
                placeholder="Add a language (e.g., English - Native)..."
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addLanguage(e.currentTarget.value);
                    e.currentTarget.value = "";
                  }
                }}
              />
              <Button
                variant="outline"
                size="icon"
                className="text-primary border-primary hover:bg-primary hover:text-primary-foreground shrink-0 h-8 w-8"
                onClick={(e) => {
                  const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                  addLanguage(input.value);
                  input.value = "";
                }}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            {data.languages.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {data.languages.map((language) => (
                  <Badge
                    key={language}
                    variant="secondary"
                    className="bg-accent/20 text-accent border-accent/30 hover:bg-accent/30 cursor-pointer group text-xs"
                  >
                    {language}
                    <X
                      className="h-3 w-3 ml-1 opacity-60 group-hover:opacity-100"
                      onClick={() => removeLanguage(language)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Projects */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle
              className="text-base text-primary cursor-pointer flex items-center gap-2"
              onClick={() => toggleSection("projects")}
            >
              Projects
              {collapsedSections.projects ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              )}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={addProject}
              className="text-primary border-primary hover:bg-primary hover:text-primary-foreground h-7 text-xs"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add
            </Button>
          </div>
        </CardHeader>
        {!collapsedSections.projects && (
          <CardContent className="space-y-3 pt-0">
            {data.projects.length === 0 ? (
              <p className="text-muted-foreground text-xs text-center py-4">
                No projects added yet. Click &quot;Add&quot; to get started.
              </p>
            ) : (
              data.projects.map((proj, index) => (
                <div key={proj.id} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Project {index + 1}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeProject(proj.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 h-6 w-6 p-0"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Input
                      value={proj.name}
                      onChange={(e) => updateProject(proj.id, "name", e.target.value)}
                      placeholder="Project Name"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Textarea
                      value={proj.description}
                      onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                      placeholder="Description..."
                      rows={2}
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground resize-none text-sm"
                    />
                    <div className="flex items-center gap-2">
                      <LinkIcon className="h-4 w-4 text-muted-foreground" />
                      <Input
                        value={proj.link || ""}
                        onChange={(e) => updateProject(proj.id, "link", e.target.value)}
                        placeholder="Project URL (optional)"
                        className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        )}
      </Card>

      {/* Certifications */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle
              className="text-base text-primary cursor-pointer flex items-center gap-2"
              onClick={() => toggleSection("certifications")}
            >
              Certifications
              {collapsedSections.certifications ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              )}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={addCertification}
              className="text-primary border-primary hover:bg-primary hover:text-primary-foreground h-7 text-xs"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add
            </Button>
          </div>
        </CardHeader>
        {!collapsedSections.certifications && (
          <CardContent className="space-y-3 pt-0">
            {data.certifications.length === 0 ? (
              <p className="text-muted-foreground text-xs text-center py-4">
                No certifications added yet. Click &quot;Add&quot; to get started.
              </p>
            ) : (
              data.certifications.map((cert, index) => (
                <div key={cert.id} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Certification {index + 1}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeCertification(cert.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 h-6 w-6 p-0"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      value={cert.name}
                      onChange={(e) => updateCertification(cert.id, "name", e.target.value)}
                      placeholder="Certification Name"
                      className="col-span-2 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, "issuer", e.target.value)}
                      placeholder="Issuing Organization"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={cert.date}
                      onChange={(e) => updateCertification(cert.id, "date", e.target.value)}
                      placeholder="Date Issued"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        )}
      </Card>

      {/* References */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle
              className="text-base text-primary cursor-pointer flex items-center gap-2"
              onClick={() => toggleSection("references")}
            >
              References
              {collapsedSections.references ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              )}
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={addReference}
              className="text-primary border-primary hover:bg-primary hover:text-primary-foreground h-7 text-xs"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add
            </Button>
          </div>
        </CardHeader>
        {!collapsedSections.references && (
          <CardContent className="space-y-3 pt-0">
            {data.references.length === 0 ? (
              <p className="text-muted-foreground text-xs text-center py-4">
                No references added yet. Click &quot;Add&quot; to get started.
              </p>
            ) : (
              data.references.map((ref, index) => (
                <div key={ref.id} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Reference {index + 1}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeReference(ref.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 h-6 w-6 p-0"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      value={ref.name}
                      onChange={(e) => updateReference(ref.id, "name", e.target.value)}
                      placeholder="Name"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={ref.position}
                      onChange={(e) => updateReference(ref.id, "position", e.target.value)}
                      placeholder="Position"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={ref.company}
                      onChange={(e) => updateReference(ref.id, "company", e.target.value)}
                      placeholder="Company"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                    <Input
                      value={ref.contact}
                      onChange={(e) => updateReference(ref.id, "contact", e.target.value)}
                      placeholder="Contact (email/phone)"
                      className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-8 text-sm"
                    />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        )}
      </Card>
    </div>
  );
}
