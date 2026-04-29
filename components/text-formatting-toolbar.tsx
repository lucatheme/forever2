"use client";

import { Bold, Italic, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TextFormattingToolbarProps {
  onBold: () => void;
  onItalic: () => void;
  onColorChange: (color: string) => void;
  currentColor?: string;
  isBold?: boolean;
  isItalic?: boolean;
}

const PRESET_COLORS = [
  "#000000", "#333333", "#666666", "#999999",
  "#1a365d", "#2c5282", "#2b6cb0", "#3182ce",
  "#234e52", "#285e61", "#2c7a7b", "#319795",
  "#742a2a", "#9b2c2c", "#c53030", "#e53e3e",
  "#744210", "#975a16", "#b7791f", "#d69e2e",
  "#22543d", "#276749", "#2f855a", "#38a169",
  "#553c9a", "#6b46c1", "#805ad5", "#9f7aea",
];

export function TextFormattingToolbar({
  onBold,
  onItalic,
  onColorChange,
  currentColor = "#000000",
  isBold = false,
  isItalic = false,
}: TextFormattingToolbarProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-card border border-border rounded-md">
      <Button
        type="button"
        variant={isBold ? "secondary" : "ghost"}
        size="icon"
        className="h-7 w-7"
        onClick={onBold}
        title="Bold"
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        type="button"
        variant={isItalic ? "secondary" : "ghost"}
        size="icon"
        className="h-7 w-7"
        onClick={onItalic}
        title="Italic"
      >
        <Italic className="h-4 w-4" />
      </Button>

      <div className="w-px h-5 bg-border mx-1" />

      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            title="Text Color"
          >
            <div className="flex flex-col items-center">
              <Palette className="h-3.5 w-3.5" />
              <div
                className="w-4 h-1 rounded-sm mt-0.5"
                style={{ backgroundColor: currentColor }}
              />
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-52 p-3" align="start">
          <div className="space-y-3">
            <Label className="text-xs">Text Color</Label>
            <div className="grid grid-cols-7 gap-1">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`w-6 h-6 rounded border transition-transform hover:scale-110 ${
                    currentColor === color ? "ring-2 ring-primary ring-offset-1" : ""
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => onColorChange(color)}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Input
                type="color"
                value={currentColor}
                onChange={(e) => onColorChange(e.target.value)}
                className="w-8 h-8 p-0 border-0 cursor-pointer"
              />
              <Input
                type="text"
                value={currentColor}
                onChange={(e) => onColorChange(e.target.value)}
                className="flex-1 h-8 text-xs font-mono"
                placeholder="#000000"
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

// Inline formatting wrapper for individual text fields
interface FormattedTextInputProps {
  value: string;
  onChange: (value: string) => void;
  formatting?: {
    bold?: boolean;
    italic?: boolean;
    color?: string;
  };
  onFormattingChange?: (formatting: { bold?: boolean; italic?: boolean; color?: string }) => void;
  placeholder?: string;
  multiline?: boolean;
  className?: string;
}

export function FormattedTextInput({
  value,
  onChange,
  formatting = {},
  onFormattingChange,
  placeholder,
  multiline = false,
  className = "",
}: FormattedTextInputProps) {
  const style = {
    fontWeight: formatting.bold ? "bold" : "normal",
    fontStyle: formatting.italic ? "italic" : "normal",
    color: formatting.color || "inherit",
  };

  if (multiline) {
    return (
      <div className="space-y-2">
        {onFormattingChange && (
          <TextFormattingToolbar
            onBold={() =>
              onFormattingChange({ ...formatting, bold: !formatting.bold })
            }
            onItalic={() =>
              onFormattingChange({ ...formatting, italic: !formatting.italic })
            }
            onColorChange={(color) =>
              onFormattingChange({ ...formatting, color })
            }
            currentColor={formatting.color}
            isBold={formatting.bold}
            isItalic={formatting.italic}
          />
        )}
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={style}
          className={`w-full min-h-[80px] px-3 py-2 bg-input border border-border rounded-md text-sm resize-y focus:outline-none focus:ring-2 focus:ring-ring ${className}`}
        />
      </div>
    );
  }

  return (
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={style}
      className={className}
    />
  );
}
