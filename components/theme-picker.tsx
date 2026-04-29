"use client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Palette, Check } from "lucide-react";
import type { CVTheme } from "@/types/cv";

interface ThemePickerProps {
  theme: CVTheme;
  onChange: (theme: CVTheme) => void;
}

const presetThemes: { name: string; colors: Omit<CVTheme, "fonts"> }[] = [
  {
    name: "Ocean",
    colors: {
      primaryColor: "#0ea5a9",
      secondaryColor: "#14b8a6",
      accentColor: "#0ea5a9",
      fontColor: "#1e293b",
      backgroundColor: "#ffffff",
    },
  },
  {
    name: "Slate",
    colors: {
      primaryColor: "#475569",
      secondaryColor: "#64748b",
      accentColor: "#475569",
      fontColor: "#1e293b",
      backgroundColor: "#ffffff",
    },
  },
  {
    name: "Navy",
    colors: {
      primaryColor: "#1e3a5f",
      secondaryColor: "#2563eb",
      accentColor: "#1e3a5f",
      fontColor: "#1e293b",
      backgroundColor: "#ffffff",
    },
  },
  {
    name: "Forest",
    colors: {
      primaryColor: "#166534",
      secondaryColor: "#22c55e",
      accentColor: "#166534",
      fontColor: "#1e293b",
      backgroundColor: "#ffffff",
    },
  },
  {
    name: "Wine",
    colors: {
      primaryColor: "#881337",
      secondaryColor: "#be185d",
      accentColor: "#881337",
      fontColor: "#1e293b",
      backgroundColor: "#ffffff",
    },
  },
  {
    name: "Charcoal",
    colors: {
      primaryColor: "#18181b",
      secondaryColor: "#3f3f46",
      accentColor: "#18181b",
      fontColor: "#27272a",
      backgroundColor: "#fafafa",
    },
  },
];

const colorOptions = [
  { label: "Primary", key: "primaryColor" as const },
  { label: "Secondary", key: "secondaryColor" as const },
  { label: "Accent", key: "accentColor" as const },
  { label: "Text", key: "fontColor" as const },
  { label: "Background", key: "backgroundColor" as const },
];

export function ThemePicker({ theme, onChange }: ThemePickerProps) {
  const handleColorChange = (key: keyof Omit<CVTheme, "fonts">, value: string) => {
    onChange({ ...theme, [key]: value });
  };

  const applyPreset = (colors: Omit<CVTheme, "fonts">) => {
    onChange({ ...theme, ...colors });
  };

  const isActivePreset = (preset: Omit<CVTheme, "fonts">) => {
    return (
      preset.primaryColor === theme.primaryColor &&
      preset.secondaryColor === theme.secondaryColor &&
      preset.accentColor === theme.accentColor &&
      preset.fontColor === theme.fontColor &&
      preset.backgroundColor === theme.backgroundColor
    );
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 border-border text-foreground hover:bg-secondary"
        >
          <Palette className="h-4 w-4" />
          <span className="hidden sm:inline">Colors</span>
          <div className="flex gap-0.5 ml-1">
            <div
              className="w-3 h-3 rounded-full border border-border"
              style={{ backgroundColor: theme.primaryColor }}
            />
            <div
              className="w-3 h-3 rounded-full border border-border"
              style={{ backgroundColor: theme.secondaryColor }}
            />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 bg-card border-border" align="end">
        <div className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-foreground">Presets</Label>
            <div className="grid grid-cols-3 gap-1.5 mt-2">
              {presetThemes.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => applyPreset(preset.colors)}
                  className={`relative flex items-center justify-center gap-1 p-1.5 rounded-md border transition-all ${
                    isActivePreset(preset.colors)
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-muted-foreground"
                  }`}
                >
                  <div className="flex gap-0.5">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: preset.colors.primaryColor }}
                    />
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: preset.colors.secondaryColor }}
                    />
                  </div>
                  <span className="text-xs text-foreground">{preset.name}</span>
                  {isActivePreset(preset.colors) && (
                    <Check className="absolute top-0.5 right-0.5 h-2.5 w-2.5 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-3">
            <Label className="text-xs font-medium text-foreground">Custom</Label>
            <div className="space-y-2 mt-2">
              {colorOptions.map((option) => (
                <div key={option.key} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{option.label}</span>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={theme[option.key]}
                      onChange={(e) => handleColorChange(option.key, e.target.value)}
                      className="w-6 h-6 rounded cursor-pointer border border-border bg-transparent"
                    />
                    <input
                      type="text"
                      value={theme[option.key]}
                      onChange={(e) => handleColorChange(option.key, e.target.value)}
                      className="w-16 text-xs px-1.5 py-1 rounded bg-secondary border border-border text-foreground font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
