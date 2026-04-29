"use client";

import { useState, useEffect } from "react";
import { LandingPage } from "@/components/landing-page";
import { CVEditor } from "@/components/cv-editor";
import { CVPreview } from "@/components/cv-preview";
import { ThemePicker } from "@/components/theme-picker";
import { FontPicker } from "@/components/font-picker";
import { SectionManager } from "@/components/section-manager";
import { PageSettingsPicker } from "@/components/page-settings";
import { PaymentModal } from "@/components/payment-modal";
import { FileText, Download, ArrowLeft, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { CVData, CVTheme, CVSection, PageSettings } from "@/types/cv";
import { AVAILABLE_FONTS } from "@/types/cv";

const initialSectionOrder: CVSection[] = [
  { id: "summary", label: "Summary", visible: true },
  { id: "experience", label: "Experience", visible: true },
  { id: "education", label: "Education", visible: true },
  { id: "skills", label: "Skills", visible: true },
  { id: "languages", label: "Languages", visible: true },
  { id: "certifications", label: "Certifications", visible: false },
  { id: "projects", label: "Projects", visible: false },
  { id: "references", label: "References", visible: false },
];

const initialCVData: CVData = {
  personalInfo: {
    fullName: "Alex Johnson",
    title: "Senior Software Engineer",
    email: "alex.johnson@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexjohnson",
    website: "alexjohnson.dev",
    summary:
      "Passionate software engineer with 8+ years of experience building scalable web applications. Specialized in React, TypeScript, and cloud architecture. Led teams of 5-10 engineers and delivered products used by millions.",
    profileImage: undefined,
  },
  experience: [
    {
      id: "1",
      company: "TechCorp Inc.",
      position: "Senior Software Engineer",
      startDate: "2021",
      endDate: "Present",
      description:
        "Led development of microservices architecture serving 10M+ users. Mentored junior developers and established coding standards.",
    },
    {
      id: "2",
      company: "StartupXYZ",
      position: "Full Stack Developer",
      startDate: "2018",
      endDate: "2021",
      description:
        "Built and maintained core product features using React and Node.js. Improved application performance by 40%.",
    },
  ],
  education: [
    {
      id: "1",
      institution: "Stanford University",
      degree: "Master of Science",
      field: "Computer Science",
      startDate: "2014",
      endDate: "2016",
    },
    {
      id: "2",
      institution: "UC Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2010",
      endDate: "2014",
    },
  ],
  skills: [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "AWS",
    "Docker",
    "PostgreSQL",
    "GraphQL",
  ],
  languages: [
    "English - Native",
    "Spanish - Fluent",
  ],
  certifications: [],
  projects: [],
  references: [],
  sectionOrder: initialSectionOrder,
};

const initialTheme: CVTheme = {
  primaryColor: "#0ea5a9",
  secondaryColor: "#14b8a6",
  accentColor: "#0ea5a9",
  fontColor: "#1e293b",
  backgroundColor: "#ffffff",
  fonts: {
    headingFont: "Inter",
    bodyFont: "Inter",
    fontSize: "medium",
    headingColor: "#1e293b",
    bodyColor: "#334155",
  },
};

const initialPageSettings: PageSettings = {
  size: "a4",
  layout: "single-column",
  margins: "normal",
};

export default function Home() {
  const [showBuilder, setShowBuilder] = useState(false);
  const [cvData, setCVData] = useState<CVData>(initialCVData);
  const [theme, setTheme] = useState<CVTheme>(initialTheme);
  const [pageSettings, setPageSettings] = useState<PageSettings>(initialPageSettings);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);

  // Load Google Fonts
  useEffect(() => {
    const fonts = AVAILABLE_FONTS.map((f) => f.value.replace(/ /g, "+")).join("|");
    const link = document.createElement("link");
    link.href = `https://fonts.googleapis.com/css2?family=${fonts.split("|").map(f => `${f}:wght@400;500;600;700`).join("&family=")}&display=swap`;
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleDownload = () => {
    if (hasPaid) {
      window.print();
    } else {
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = () => {
    setHasPaid(true);
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const handleSectionOrderChange = (sections: CVSection[]) => {
    setCVData({ ...cvData, sectionOrder: sections });
  };

  const handleFontChange = (fonts: CVTheme["fonts"]) => {
    setTheme({ ...theme, fonts });
  };

  if (!showBuilder) {
    return <LandingPage onGetStarted={() => setShowBuilder(true)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 print:hidden">
        <div className="flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowBuilder(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                <FileText className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-base font-bold text-foreground hidden sm:block">
                LucaTheme
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SectionManager
              sections={cvData.sectionOrder}
              onChange={handleSectionOrderChange}
            />
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Settings2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Page</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72" align="end">
                <PageSettingsPicker
                  settings={pageSettings}
                  onChange={setPageSettings}
                />
              </PopoverContent>
            </Popover>
            <FontPicker fonts={theme.fonts} onChange={handleFontChange} />
            <ThemePicker theme={theme} onChange={setTheme} />
            <Button
              onClick={handleDownload}
              size="sm"
              className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">
                {hasPaid ? "Download PDF" : "Download ($5)"}
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-56px)]">
        {/* Editor Panel */}
        <div className="w-full md:w-[45%] lg:w-[40%] border-r border-border overflow-hidden print:hidden">
          <CVEditor data={cvData} onChange={setCVData} />
        </div>

        {/* Preview Panel */}
        <div className="hidden md:block md:w-[55%] lg:w-[60%] bg-muted/30 overflow-auto p-6 print:w-full print:p-0 print:bg-transparent">
          <CVPreview data={cvData} theme={theme} pageSettings={pageSettings} />
        </div>
      </div>

      {/* Mobile Preview Toggle */}
      <div className="fixed bottom-4 right-4 md:hidden print:hidden">
        <Button
          onClick={() => {
            const preview = document.getElementById("mobile-preview");
            if (preview) {
              preview.classList.toggle("hidden");
            }
          }}
          className="bg-primary text-primary-foreground shadow-lg"
        >
          Toggle Preview
        </Button>
      </div>

      {/* Mobile Preview */}
      <div
        id="mobile-preview"
        className="hidden fixed inset-0 z-50 bg-muted/95 overflow-auto p-4 md:hidden print:hidden"
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const preview = document.getElementById("mobile-preview");
            if (preview) {
              preview.classList.add("hidden");
            }
          }}
          className="absolute top-4 right-4"
        >
          Close
        </Button>
        <div className="pt-12 pb-20">
          <CVPreview data={cvData} theme={theme} pageSettings={pageSettings} />
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        open={showPaymentModal}
        onOpenChange={setShowPaymentModal}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print\\:w-full,
          .print\\:w-full * {
            visibility: visible;
          }
          .print\\:w-full {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
