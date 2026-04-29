"use client";

import { Button } from "@/components/ui/button";
import { FileText, Palette, Type, Layers, Sparkles, ArrowRight, Check, Layout, Image, Download, CreditCard } from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: FileText,
      title: "Real-time Preview",
      description: "See changes instantly as you type. No refreshing needed.",
    },
    {
      icon: Palette,
      title: "Custom Colors",
      description: "Choose from preset themes or create your own color palette.",
    },
    {
      icon: Type,
      title: "70+ Google Fonts",
      description: "Select from 70+ fonts with custom colors for headings and body.",
    },
    {
      icon: Layers,
      title: "Drag & Drop",
      description: "Reorder sections with simple drag and drop. Hide what you don't need.",
    },
    {
      icon: Layout,
      title: "Multiple Layouts",
      description: "Choose from 6 professional layouts including split-page designs.",
    },
    {
      icon: Image,
      title: "Image Upload",
      description: "Add your professional photo directly to your CV.",
    },
  ];

  const pageSizes = ["A4", "US Letter", "Legal", "Executive", "A3", "A5", "B5", "Tabloid"];

  const benefits = [
    "No account required",
    "Professional templates",
    "8 page size options",
    "Works on any device",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">LucaTheme</span>
          </div>
          <Button
            onClick={onGetStarted}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Start Building
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            Professional CV Builder
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            Create stunning CVs with <span className="text-primary">LucaTheme</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
            The most powerful CV builder with 70+ fonts, 6 layouts, 8 page sizes, image uploads, 
            and Microsoft Word-like features. Build your dream resume in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14"
            >
              Create Your CV
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Check className="h-4 w-4 text-primary" />
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-xl border border-border overflow-hidden shadow-2xl bg-card">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/50">
              <div className="w-3 h-3 rounded-full bg-destructive/50" />
              <div className="w-3 h-3 rounded-full bg-chart-4/50" />
              <div className="w-3 h-3 rounded-full bg-chart-2/50" />
              <span className="ml-4 text-xs text-muted-foreground">LucaTheme CV Builder</span>
            </div>
            <div className="grid md:grid-cols-2 min-h-[400px]">
              {/* Editor Preview */}
              <div className="p-6 border-r border-border bg-card">
                <div className="space-y-4">
                  <div className="h-8 bg-secondary rounded-md w-3/4" />
                  <div className="h-4 bg-secondary/50 rounded w-1/2" />
                  <div className="space-y-2 mt-6">
                    <div className="h-10 bg-secondary rounded-md" />
                    <div className="h-10 bg-secondary rounded-md" />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-10 bg-secondary rounded-md" />
                      <div className="h-10 bg-secondary rounded-md" />
                    </div>
                  </div>
                  <div className="h-20 bg-secondary rounded-md mt-4" />
                </div>
              </div>
              {/* CV Preview */}
              <div className="p-6 bg-muted/30">
                <div className="bg-background rounded-lg p-4 shadow-lg flex">
                  <div className="w-1/3 bg-primary/80 rounded-l-md p-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 mx-auto mb-2" />
                    <div className="h-3 bg-white/30 rounded w-3/4 mx-auto mb-1" />
                    <div className="h-2 bg-white/20 rounded w-1/2 mx-auto mb-4" />
                    <div className="space-y-2">
                      <div className="h-2 bg-white/20 rounded w-full" />
                      <div className="h-2 bg-white/20 rounded w-2/3" />
                    </div>
                  </div>
                  <div className="w-2/3 p-3">
                    <div className="h-3 bg-primary/30 rounded w-1/4 mb-2" />
                    <div className="h-2 bg-secondary/50 rounded w-full mb-1" />
                    <div className="h-2 bg-secondary/50 rounded w-5/6 mb-4" />
                    <div className="h-3 bg-primary/30 rounded w-1/3 mb-2" />
                    <div className="flex gap-1">
                      <div className="h-5 bg-primary/10 border border-primary/20 rounded-full w-12" />
                      <div className="h-5 bg-primary/10 border border-primary/20 rounded-full w-14" />
                      <div className="h-5 bg-primary/10 border border-primary/20 rounded-full w-10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page Sizes Section */}
      <section className="py-12 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-lg font-semibold text-foreground mb-4">Supported Page Sizes</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {pageSizes.map((size) => (
              <span
                key={size}
                className="px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Powerful Features
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to create professional resumes, just like Microsoft Word
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple Pricing
            </h2>
            <p className="text-muted-foreground text-lg">
              Build for free, pay only when you download
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="text-xl font-semibold text-foreground mb-2">Free Builder</h3>
              <p className="text-3xl font-bold text-foreground mb-4">$0</p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Full editor access
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  All layouts and fonts
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Real-time preview
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Image upload
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border-2 border-primary bg-card relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                To Download
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">PDF Download</h3>
              <p className="text-3xl font-bold text-foreground mb-4">
                $5 <span className="text-sm font-normal text-muted-foreground">one-time</span>
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <Download className="h-4 w-4 text-primary" />
                  High-quality PDF export
                </li>
                <li className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-primary" />
                  Secure Stripe payment
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Print-ready format
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Instant download
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-b from-primary/10 to-primary/5 border border-primary/20">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to build your CV?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Start creating your professional resume now with LucaTheme. It only takes a few minutes.
            </p>
            <Button
              size="lg"
              onClick={onGetStarted}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 h-14"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <span className="font-bold text-foreground">LucaTheme</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Professional CV Builder. $5 to download.
          </p>
        </div>
      </footer>
    </div>
  );
}
