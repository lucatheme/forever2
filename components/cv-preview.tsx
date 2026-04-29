"use client";

import { Mail, Phone, MapPin, Linkedin, Globe, ExternalLink, Award, FolderOpen, Users } from "lucide-react";
import type { CVData, CVTheme, SectionType, PageSettings } from "@/types/cv";
import { PAGE_SIZES } from "@/types/cv";

interface CVPreviewProps {
  data: CVData;
  theme: CVTheme;
  pageSettings: PageSettings;
}

export function CVPreview({ data, theme, pageSettings }: CVPreviewProps) {
  const { personalInfo, experience, education, skills, languages, certifications, projects, references, sectionOrder } = data;

  const fontSizeMap = {
    small: { heading: "text-2xl", subheading: "text-sm", body: "text-xs", section: "text-xs" },
    medium: { heading: "text-3xl", subheading: "text-base", body: "text-sm", section: "text-sm" },
    large: { heading: "text-4xl", subheading: "text-lg", body: "text-base", section: "text-base" },
  };

  const sizes = fontSizeMap[theme.fonts.fontSize];

  const marginMap = {
    narrow: "p-4",
    normal: "p-8",
    wide: "p-12",
  };

  const pageSize = PAGE_SIZES.find(p => p.id === pageSettings.size) || PAGE_SIZES[0];

  const renderSection = (sectionId: SectionType, inSidebar: boolean = false) => {
    const headingColor = inSidebar && (pageSettings.layout === 'sidebar-left' || pageSettings.layout === 'sidebar-right' || pageSettings.layout === 'modern-split') 
      ? "#ffffff" 
      : theme.fonts.headingColor;
    const bodyColor = inSidebar && (pageSettings.layout === 'sidebar-left' || pageSettings.layout === 'sidebar-right' || pageSettings.layout === 'modern-split') 
      ? "rgba(255,255,255,0.9)" 
      : theme.fonts.bodyColor;

    switch (sectionId) {
      case "summary":
        if (!personalInfo.summary) return null;
        return (
          <section key="summary" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-2`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              About
            </h2>
            <p
              className={`${sizes.body} leading-relaxed`}
              style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
            >
              {personalInfo.summary}
            </p>
          </section>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <section key="experience" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-3`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1 flex-wrap gap-1">
                    <div>
                      <h3
                        className="font-semibold"
                        style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
                      >
                        {exp.position || "Position"}
                      </h3>
                      <p
                        className={`${sizes.body} font-medium`}
                        style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
                      >
                        {exp.company || "Company"}
                      </p>
                    </div>
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: theme.accentColor + "20",
                        color: theme.accentColor,
                        fontFamily: theme.fonts.bodyFont,
                      }}
                    >
                      {exp.startDate || "Start"} - {exp.endDate || "Present"}
                    </span>
                  </div>
                  {exp.description && (
                    <p
                      className={`${sizes.body} mt-1 leading-relaxed`}
                      style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
                    >
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case "education":
        if (education.length === 0) return null;
        return (
          <section key="education" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-3`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h3
                    className="font-semibold text-sm"
                    style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
                  >
                    {edu.degree || "Degree"} {edu.field && `in ${edu.field}`}
                  </h3>
                  <p
                    className={sizes.body}
                    style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
                  >
                    {edu.institution || "Institution"}
                  </p>
                  <span
                    className="text-xs"
                    style={{ color: theme.accentColor, fontFamily: theme.fonts.bodyFont }}
                  >
                    {edu.startDate || "Start"} - {edu.endDate || "End"}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );

      case "skills":
        if (skills.length === 0) return null;
        return (
          <section key="skills" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-2`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    backgroundColor: inSidebar ? "rgba(255,255,255,0.2)" : theme.primaryColor + "15",
                    color: inSidebar ? "#ffffff" : theme.primaryColor,
                    border: inSidebar ? "1px solid rgba(255,255,255,0.3)" : `1px solid ${theme.primaryColor}40`,
                    fontFamily: theme.fonts.bodyFont,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        );

      case "languages":
        if (languages.length === 0) return null;
        return (
          <section key="languages" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-2`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              Languages
            </h2>
            <div className="space-y-1">
              {languages.map((lang) => (
                <p
                  key={lang}
                  className={sizes.body}
                  style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
                >
                  {lang}
                </p>
              ))}
            </div>
          </section>
        );

      case "certifications":
        if (certifications.length === 0) return null;
        return (
          <section key="certifications" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              <Award className="h-4 w-4" />
              Certifications
            </h2>
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert.id}>
                  <p
                    className={`${sizes.body} font-medium`}
                    style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
                  >
                    {cert.name || "Certification"}
                  </p>
                  <p
                    className="text-xs"
                    style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor, opacity: 0.8 }}
                  >
                    {cert.issuer} {cert.date && `• ${cert.date}`}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <section key="projects" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              <FolderOpen className="h-4 w-4" />
              Projects
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-center gap-2">
                    <p
                      className={`${sizes.body} font-medium`}
                      style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
                    >
                      {proj.name || "Project"}
                    </p>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: theme.accentColor }}
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  {proj.description && (
                    <p
                      className="text-xs mt-0.5"
                      style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor, opacity: 0.9 }}
                    >
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case "references":
        if (references.length === 0) return null;
        return (
          <section key="references" className="mb-5">
            <h2
              className={`${sizes.section} font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5`}
              style={{ color: headingColor, fontFamily: theme.fonts.headingFont }}
            >
              <Users className="h-4 w-4" />
              References
            </h2>
            <div className="space-y-3">
              {references.map((ref) => (
                <div key={ref.id}>
                  <p
                    className={`${sizes.body} font-medium`}
                    style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor }}
                  >
                    {ref.name || "Name"}
                  </p>
                  <p
                    className="text-xs"
                    style={{ fontFamily: theme.fonts.bodyFont, color: bodyColor, opacity: 0.8 }}
                  >
                    {ref.position} at {ref.company}
                  </p>
                  {ref.contact && (
                    <p
                      className="text-xs"
                      style={{ fontFamily: theme.fonts.bodyFont, color: theme.accentColor }}
                    >
                      {ref.contact}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  const visibleSections = sectionOrder.filter((section) => section.visible);

  const renderHeader = (inSidebar: boolean = false) => {
    const textColor = inSidebar ? "#ffffff" : theme.fonts.headingColor;
    const subtextColor = inSidebar ? "rgba(255,255,255,0.9)" : theme.fonts.bodyColor;

    return (
      <div className={inSidebar ? "mb-6" : "mb-6"}>
        {personalInfo.profileImage && (
          <img
            src={personalInfo.profileImage}
            alt={personalInfo.fullName}
            className={`rounded-full object-cover mb-3 ${inSidebar ? "w-24 h-24 mx-auto" : "w-20 h-20"}`}
            style={{ border: `3px solid ${theme.primaryColor}` }}
          />
        )}
        <h1
          className={`${sizes.heading} font-bold mb-1`}
          style={{ color: textColor, fontFamily: theme.fonts.headingFont }}
        >
          {personalInfo.fullName || "Your Name"}
        </h1>
        <p
          className={`${sizes.subheading} font-medium mb-3`}
          style={{ color: theme.accentColor, fontFamily: theme.fonts.headingFont }}
        >
          {personalInfo.title || "Professional Title"}
        </p>

        <div
          className={`flex flex-col gap-1.5 ${sizes.body}`}
          style={{ color: subtextColor, fontFamily: theme.fonts.bodyFont }}
        >
          {personalInfo.email && (
            <div className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span className="truncate">{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1.5">
              <Linkedin className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span className="truncate">{personalInfo.linkedin}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accentColor }} />
              <span className="truncate">{personalInfo.website}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Single column layout
  if (pageSettings.layout === 'single-column') {
    return (
      <div
        className={`w-full mx-auto shadow-2xl ${marginMap[pageSettings.margins]}`}
        style={{
          backgroundColor: theme.backgroundColor,
          color: theme.fonts.bodyColor,
          maxWidth: pageSize.width,
          minHeight: pageSize.height,
        }}
      >
        <div className="pb-4 mb-4" style={{ borderBottom: `2px solid ${theme.primaryColor}` }}>
          <div className="flex items-start gap-4">
            {personalInfo.profileImage && (
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.fullName}
                className="w-20 h-20 rounded-full object-cover shrink-0"
                style={{ border: `3px solid ${theme.primaryColor}` }}
              />
            )}
            <div className="flex-1">
              <h1
                className={`${sizes.heading} font-bold mb-1`}
                style={{ color: theme.fonts.headingColor, fontFamily: theme.fonts.headingFont }}
              >
                {personalInfo.fullName || "Your Name"}
              </h1>
              <p
                className={`${sizes.subheading} font-medium mb-2`}
                style={{ color: theme.accentColor, fontFamily: theme.fonts.headingFont }}
              >
                {personalInfo.title || "Professional Title"}
              </p>
              <div className={`flex flex-wrap gap-3 ${sizes.body}`} style={{ fontFamily: theme.fonts.bodyFont }}>
                {personalInfo.email && (
                  <div className="flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                    <span>{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" style={{ color: theme.accentColor }} />
                    <span>{personalInfo.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {visibleSections.map((section) => renderSection(section.id))}
      </div>
    );
  }

  // Sidebar layouts
  if (pageSettings.layout === 'sidebar-left' || pageSettings.layout === 'sidebar-right') {
    const sidebarSections = ['skills', 'languages', 'certifications'] as SectionType[];
    const mainSections = ['summary', 'experience', 'education', 'projects', 'references'] as SectionType[];

    const sidebar = (
      <div
        className="w-1/3 p-5"
        style={{ backgroundColor: theme.primaryColor }}
      >
        {renderHeader(true)}
        {visibleSections
          .filter(s => sidebarSections.includes(s.id))
          .map(section => renderSection(section.id, true))}
      </div>
    );

    const main = (
      <div className="w-2/3 p-6">
        {visibleSections
          .filter(s => mainSections.includes(s.id))
          .map(section => renderSection(section.id))}
      </div>
    );

    return (
      <div
        className="w-full mx-auto shadow-2xl flex"
        style={{
          backgroundColor: theme.backgroundColor,
          color: theme.fonts.bodyColor,
          maxWidth: pageSize.width,
          minHeight: pageSize.height,
        }}
      >
        {pageSettings.layout === 'sidebar-left' ? (
          <>{sidebar}{main}</>
        ) : (
          <>{main}{sidebar}</>
        )}
      </div>
    );
  }

  // Two column layouts
  if (pageSettings.layout === 'two-column-left' || pageSettings.layout === 'two-column-right') {
    const leftSections = ['summary', 'experience', 'projects'] as SectionType[];
    const rightSections = ['education', 'skills', 'languages', 'certifications', 'references'] as SectionType[];

    const leftContent = (
      <div className="w-3/5 pr-4 border-r border-gray-200">
        {visibleSections
          .filter(s => leftSections.includes(s.id))
          .map(section => renderSection(section.id))}
      </div>
    );

    const rightContent = (
      <div className="w-2/5 pl-4">
        {visibleSections
          .filter(s => rightSections.includes(s.id))
          .map(section => renderSection(section.id))}
      </div>
    );

    return (
      <div
        className={`w-full mx-auto shadow-2xl ${marginMap[pageSettings.margins]}`}
        style={{
          backgroundColor: theme.backgroundColor,
          color: theme.fonts.bodyColor,
          maxWidth: pageSize.width,
          minHeight: pageSize.height,
        }}
      >
        <div className="pb-4 mb-4" style={{ borderBottom: `2px solid ${theme.primaryColor}` }}>
          <div className="flex items-start gap-4">
            {personalInfo.profileImage && (
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.fullName}
                className="w-20 h-20 rounded-full object-cover shrink-0"
                style={{ border: `3px solid ${theme.primaryColor}` }}
              />
            )}
            <div>
              <h1
                className={`${sizes.heading} font-bold mb-1`}
                style={{ color: theme.fonts.headingColor, fontFamily: theme.fonts.headingFont }}
              >
                {personalInfo.fullName || "Your Name"}
              </h1>
              <p
                className={`${sizes.subheading} font-medium`}
                style={{ color: theme.accentColor, fontFamily: theme.fonts.headingFont }}
              >
                {personalInfo.title || "Professional Title"}
              </p>
            </div>
          </div>
        </div>
        <div className="flex">
          {pageSettings.layout === 'two-column-left' ? (
            <>{leftContent}{rightContent}</>
          ) : (
            <>{rightContent}{leftContent}</>
          )}
        </div>
      </div>
    );
  }

  // Modern split layout
  if (pageSettings.layout === 'modern-split') {
    const leftSections = ['skills', 'languages', 'certifications', 'references'] as SectionType[];
    const rightSections = ['summary', 'experience', 'education', 'projects'] as SectionType[];

    return (
      <div
        className="w-full mx-auto shadow-2xl flex"
        style={{
          backgroundColor: theme.backgroundColor,
          maxWidth: pageSize.width,
          minHeight: pageSize.height,
        }}
      >
        <div
          className="w-2/5 p-6"
          style={{ backgroundColor: theme.primaryColor }}
        >
          {renderHeader(true)}
          {visibleSections
            .filter(s => leftSections.includes(s.id))
            .map(section => renderSection(section.id, true))}
        </div>
        <div className="w-3/5 p-6" style={{ color: theme.fonts.bodyColor }}>
          {visibleSections
            .filter(s => rightSections.includes(s.id))
            .map(section => renderSection(section.id))}
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div
      className={`w-full mx-auto shadow-2xl ${marginMap[pageSettings.margins]}`}
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.fonts.bodyColor,
        maxWidth: pageSize.width,
        minHeight: pageSize.height,
      }}
    >
      {renderHeader()}
      {visibleSections.map((section) => renderSection(section.id))}
    </div>
  );
}
