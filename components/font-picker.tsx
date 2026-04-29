"use client";

import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Type, Palette, Bold, Italic } from "lucide-react";
import type { FontSettings, FontWeight, FontStyle } from "@/types/cv";
import { AVAILABLE_FONTS } from "@/types/cv";

interface FontPickerProps {
  fonts: FontSettings;
  onChange: (fonts: FontSettings) => void;
}

const COLOR_PRESETS = [
  "#000000", "#1a1a1a", "#333333", "#4a4a4a", "#6b7280", "#9ca3af",
  "#1a365d", "#2c5282", "#2b6cb0", "#3182ce", "#4299e1", "#63b3ed",
  "#234e52", "#285e61", "#2c7a7b", "#319795", "#38b2ac", "#4fd1c5",
  "#742a2a", "#9b2c2c", "#c53030", "#e53e3e", "#fc8181", "#feb2b2",
  "#744210", "#975a16", "#b7791f", "#d69e2e", "#ecc94b", "#faf089",
  "#22543d", "#276749", "#2f855a", "#38a169", "#48bb78", "#68d391",
  "#553c9a", "#6b46c1", "#805ad5", "#9f7aea", "#b794f4", "#d6bcfa",
  "#702459", "#97266d", "#b83280", "#d53f8c", "#ed64a6", "#f687b3",
];

export function FontPicker({ fonts, onChange }: FontPickerProps) {
  const handleFontChange = <K extends keyof FontSettings>(key: K, value: FontSettings[K]) => {
    onChange({ ...fonts, [key]: value });
  };

  const sansSerif = AVAILABLE_FONTS.filter((f) => f.category === "sans-serif");
  const serif = AVAILABLE_FONTS.filter((f) => f.category === "serif");
  const monospace = AVAILABLE_FONTS.filter((f) => f.category === "monospace");
  const display = AVAILABLE_FONTS.filter((f) => f.category === "display");

  const fontWeightOptions: { value: FontWeight; label: string }[] = [
    { value: 'light', label: 'Light' },
    { value: 'normal', label: 'Normal' },
    { value: 'bold', label: 'Bold' },
  ];

  const fontStyleOptions: { value: FontStyle; label: string; icon: React.ReactNode }[] = [
    { value: 'normal', label: 'Normal', icon: <span className="text-xs">Aa</span> },
    { value: 'italic', label: 'Italic', icon: <Italic className="h-3 w-3" /> },
  ];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 border-border text-foreground hover:bg-secondary"
        >
          <Type className="h-4 w-4" />
          <span>Fonts</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[420px] bg-card border-border max-h-[85vh] overflow-y-auto" align="end">
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Type className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">Typography Settings</span>
          </div>

          {/* Heading Font */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Heading Font
            </Label>
            <Select
              value={fonts.headingFont}
              onValueChange={(value) => handleFontChange("headingFont", value)}
            >
              <SelectTrigger className="bg-secondary border-border text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border max-h-64">
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                  Sans Serif ({sansSerif.length})
                </div>
                {sansSerif.map((font) => (
                  <SelectItem
                    key={font.value}
                    value={font.value}
                    className="text-foreground"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </SelectItem>
                ))}
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                  Serif ({serif.length})
                </div>
                {serif.map((font) => (
                  <SelectItem
                    key={font.value}
                    value={font.value}
                    className="text-foreground"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </SelectItem>
                ))}
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                  Display ({display.length})
                </div>
                {display.map((font) => (
                  <SelectItem
                    key={font.value}
                    value={font.value}
                    className="text-foreground"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </SelectItem>
                ))}
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                  Monospace ({monospace.length})
                </div>
                {monospace.map((font) => (
                  <SelectItem
                    key={font.value}
                    value={font.value}
                    className="text-foreground"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Heading Font Weight & Style */}
            <div className="flex gap-2">
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground">Weight</Label>
                <div className="flex gap-1 mt-1">
                  {fontWeightOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleFontChange("headingWeight", option.value)}
                      className={`flex-1 py-1.5 px-2 rounded text-xs transition-colors ${
                        fonts.headingWeight === option.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      <Bold className={`h-3 w-3 mx-auto ${option.value === 'light' ? 'opacity-40' : option.value === 'normal' ? 'opacity-70' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground">Style</Label>
                <div className="flex gap-1 mt-1">
                  {fontStyleOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleFontChange("headingStyle", option.value)}
                      className={`flex-1 py-1.5 px-2 rounded text-xs transition-colors ${
                        fonts.headingStyle === option.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {option.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Body Font */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Body Font
            </Label>
            <Select
              value={fonts.bodyFont}
              onValueChange={(value) => handleFontChange("bodyFont", value)}
            >
              <SelectTrigger className="bg-secondary border-border text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border max-h-64">
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                  Sans Serif ({sansSerif.length})
                </div>
                {sansSerif.map((font) => (
                  <SelectItem
                    key={font.value}
                    value={font.value}
                    className="text-foreground"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </SelectItem>
                ))}
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                  Serif ({serif.length})
                </div>
                {serif.map((font) => (
                  <SelectItem
                    key={font.value}
                    value={font.value}
                    className="text-foreground"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </SelectItem>
                ))}
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50">
                  Monospace ({monospace.length})
                </div>
                {monospace.map((font) => (
                  <SelectItem
                    key={font.value}
                    value={font.value}
                    className="text-foreground"
                    style={{ fontFamily: font.value }}
                  >
                    {font.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Body Font Weight & Style */}
            <div className="flex gap-2">
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground">Weight</Label>
                <div className="flex gap-1 mt-1">
                  {fontWeightOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleFontChange("bodyWeight", option.value)}
                      className={`flex-1 py-1.5 px-2 rounded text-xs transition-colors ${
                        fonts.bodyWeight === option.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      <Bold className={`h-3 w-3 mx-auto ${option.value === 'light' ? 'opacity-40' : option.value === 'normal' ? 'opacity-70' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <Label className="text-xs text-muted-foreground">Style</Label>
                <div className="flex gap-1 mt-1">
                  {fontStyleOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleFontChange("bodyStyle", option.value)}
                      className={`flex-1 py-1.5 px-2 rounded text-xs transition-colors ${
                        fonts.bodyStyle === option.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {option.icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Font Size */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Font Size
            </Label>
            <div className="flex gap-2">
              {(["small", "medium", "large"] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => handleFontChange("fontSize", size)}
                  className={`flex-1 py-2 px-3 rounded-md text-sm capitalize transition-colors ${
                    fonts.fontSize === size
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Font Colors */}
          <div className="space-y-3 pt-3 border-t border-border">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Font Colors</span>
            </div>

            {/* Heading Color */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Heading Color</Label>
              <div className="space-y-2">
                <div className="grid grid-cols-12 gap-1">
                  {COLOR_PRESETS.map((color) => (
                    <button
                      key={`heading-${color}`}
                      type="button"
                      className={`w-5 h-5 rounded border transition-transform hover:scale-110 ${
                        fonts.headingColor === color ? "ring-2 ring-primary ring-offset-1" : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => handleFontChange("headingColor", color)}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="color"
                    value={fonts.customHeadingColor || fonts.headingColor}
                    onChange={(e) => {
                      handleFontChange("customHeadingColor", e.target.value);
                      handleFontChange("headingColor", e.target.value);
                    }}
                    className="w-8 h-8 p-0 border-0 cursor-pointer"
                  />
                  <Input
                    type="text"
                    placeholder="#000000"
                    value={fonts.customHeadingColor || fonts.headingColor}
                    onChange={(e) => {
                      handleFontChange("customHeadingColor", e.target.value);
                      handleFontChange("headingColor", e.target.value);
                    }}
                    className="flex-1 h-8 text-xs bg-secondary border-border"
                  />
                </div>
              </div>
            </div>

            {/* Body Color */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Body Text Color</Label>
              <div className="space-y-2">
                <div className="grid grid-cols-12 gap-1">
                  {COLOR_PRESETS.map((color) => (
                    <button
                      key={`body-${color}`}
                      type="button"
                      className={`w-5 h-5 rounded border transition-transform hover:scale-110 ${
                        fonts.bodyColor === color ? "ring-2 ring-primary ring-offset-1" : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => handleFontChange("bodyColor", color)}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="color"
                    value={fonts.customBodyColor || fonts.bodyColor}
                    onChange={(e) => {
                      handleFontChange("customBodyColor", e.target.value);
                      handleFontChange("bodyColor", e.target.value);
                    }}
                    className="w-8 h-8 p-0 border-0 cursor-pointer"
                  />
                  <Input
                    type="text"
                    placeholder="#333333"
                    value={fonts.customBodyColor || fonts.bodyColor}
                    onChange={(e) => {
                      handleFontChange("customBodyColor", e.target.value);
                      handleFontChange("bodyColor", e.target.value);
                    }}
                    className="flex-1 h-8 text-xs bg-secondary border-border"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground">
              70+ fonts from Google Fonts. Preview updates in real-time.
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
