"use client";

import { PageSettings, PAGE_SIZES, LAYOUT_TYPES, MarginSize, MARGIN_SIZES, CustomMargins } from "@/types/cv";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Layout, Palette } from "lucide-react";

interface PageSettingsPickerProps {
  settings: PageSettings;
  onChange: (settings: PageSettings) => void;
}

const COLOR_PRESETS = [
  "#ffffff", "#f8fafc", "#f1f5f9", "#e2e8f0",
  "#fefce8", "#fef3c7", "#ecfccb", "#d1fae5",
  "#e0f2fe", "#dbeafe", "#e0e7ff", "#ede9fe",
  "#fce7f3", "#ffe4e6", "#1a1a1a", "#0f172a",
];

export function PageSettingsPicker({ settings, onChange }: PageSettingsPickerProps) {
  const handleCustomMarginChange = (side: keyof CustomMargins, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newCustomMargins = {
      ...settings.customMargins,
      [side]: numValue,
    } as CustomMargins;
    onChange({ ...settings, customMargins: newCustomMargins });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <FileText className="h-4 w-4" />
        Page Settings
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Page Size</Label>
          <Select
            value={settings.size}
            onValueChange={(value) =>
              onChange({ ...settings, size: value as PageSettings["size"] })
            }
          >
            <SelectTrigger className="h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZES.map((size) => (
                <SelectItem key={size.id} value={size.id} className="text-xs">
                  <span className="font-medium">{size.name}</span>
                  <span className="ml-2 text-muted-foreground">
                    ({size.width} x {size.height})
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Layout</Label>
          <Select
            value={settings.layout}
            onValueChange={(value) =>
              onChange({ ...settings, layout: value as PageSettings["layout"] })
            }
          >
            <SelectTrigger className="h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LAYOUT_TYPES.map((layout) => (
                <SelectItem key={layout.id} value={layout.id} className="text-xs">
                  <div className="flex flex-col">
                    <span className="font-medium">{layout.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Margins</Label>
          <Select
            value={settings.margins}
            onValueChange={(value) =>
              onChange({ ...settings, margins: value as MarginSize })
            }
          >
            <SelectTrigger className="h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MARGIN_SIZES.map((margin) => (
                <SelectItem key={margin.id} value={margin.id} className="text-xs">
                  {margin.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Custom Margins */}
        {settings.margins === 'custom' && (
          <div className="space-y-2 p-3 bg-secondary/50 rounded-md">
            <Label className="text-xs text-muted-foreground">Custom Margins (inches)</Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Top</Label>
                <Input
                  type="number"
                  step="0.125"
                  min="0"
                  max="3"
                  value={settings.customMargins?.top || 0.5}
                  onChange={(e) => handleCustomMarginChange('top', e.target.value)}
                  className="h-7 text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Bottom</Label>
                <Input
                  type="number"
                  step="0.125"
                  min="0"
                  max="3"
                  value={settings.customMargins?.bottom || 0.5}
                  onChange={(e) => handleCustomMarginChange('bottom', e.target.value)}
                  className="h-7 text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Left</Label>
                <Input
                  type="number"
                  step="0.125"
                  min="0"
                  max="3"
                  value={settings.customMargins?.left || 0.5}
                  onChange={(e) => handleCustomMarginChange('left', e.target.value)}
                  className="h-7 text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Right</Label>
                <Input
                  type="number"
                  step="0.125"
                  min="0"
                  max="3"
                  value={settings.customMargins?.right || 0.5}
                  onChange={(e) => handleCustomMarginChange('right', e.target.value)}
                  className="h-7 text-xs"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Background & Column Colors */}
      <div className="space-y-3 pt-3 border-t border-border">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Palette className="h-4 w-4" />
          Page Colors
        </div>

        {/* Page Background Color */}
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Page Background</Label>
          <div className="flex gap-2">
            <div className="grid grid-cols-8 gap-1 flex-1">
              {COLOR_PRESETS.map((color) => (
                <button
                  key={`bg-${color}`}
                  type="button"
                  className={`w-6 h-6 rounded border transition-transform hover:scale-110 ${
                    settings.backgroundColor === color ? "ring-2 ring-primary ring-offset-1" : ""
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => onChange({ ...settings, backgroundColor: color })}
                />
              ))}
            </div>
            <Input
              type="color"
              value={settings.backgroundColor}
              onChange={(e) => onChange({ ...settings, backgroundColor: e.target.value })}
              className="w-8 h-8 p-0 border-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Column Colors - only show for two-column layouts */}
        {(settings.layout !== 'single-column') && (
          <>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Left Column / Sidebar Color</Label>
              <div className="flex gap-2">
                <div className="grid grid-cols-8 gap-1 flex-1">
                  {COLOR_PRESETS.map((color) => (
                    <button
                      key={`left-${color}`}
                      type="button"
                      className={`w-6 h-6 rounded border transition-transform hover:scale-110 ${
                        settings.leftColumnColor === color ? "ring-2 ring-primary ring-offset-1" : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => onChange({ ...settings, leftColumnColor: color })}
                    />
                  ))}
                </div>
                <Input
                  type="color"
                  value={settings.leftColumnColor}
                  onChange={(e) => onChange({ ...settings, leftColumnColor: e.target.value })}
                  className="w-8 h-8 p-0 border-0 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground">Right Column / Main Color</Label>
              <div className="flex gap-2">
                <div className="grid grid-cols-8 gap-1 flex-1">
                  {COLOR_PRESETS.map((color) => (
                    <button
                      key={`right-${color}`}
                      type="button"
                      className={`w-6 h-6 rounded border transition-transform hover:scale-110 ${
                        settings.rightColumnColor === color ? "ring-2 ring-primary ring-offset-1" : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => onChange({ ...settings, rightColumnColor: color })}
                    />
                  ))}
                </div>
                <Input
                  type="color"
                  value={settings.rightColumnColor}
                  onChange={(e) => onChange({ ...settings, rightColumnColor: e.target.value })}
                  className="w-8 h-8 p-0 border-0 cursor-pointer"
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Layout Preview */}
      <div className="mt-4 space-y-2">
        <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Layout className="h-3 w-3" />
          Layout Preview
        </Label>
        <div className="border border-border rounded-md p-2 bg-card">
          <LayoutPreview layout={settings.layout} leftColor={settings.leftColumnColor} rightColor={settings.rightColumnColor} />
        </div>
      </div>
    </div>
  );
}

function LayoutPreview({ layout, leftColor, rightColor }: { layout: PageSettings["layout"]; leftColor: string; rightColor: string }) {
  const baseClasses = "w-full h-20 rounded border border-border overflow-hidden";

  switch (layout) {
    case "single-column":
      return (
        <div className={baseClasses}>
          <div className="h-full p-1" style={{ backgroundColor: rightColor || '#ffffff' }}>
            <div className="h-2 w-1/2 bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded mb-0.5" />
            <div className="h-1 w-full bg-gray-200 rounded mb-0.5" />
            <div className="h-1 w-3/4 bg-gray-200 rounded" />
          </div>
        </div>
      );
    case "two-column-left":
      return (
        <div className={`${baseClasses} flex`}>
          <div className="w-2/3 h-full p-1 border-r border-border" style={{ backgroundColor: leftColor || '#ffffff' }}>
            <div className="h-2 w-1/2 bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded mb-0.5" />
            <div className="h-1 w-full bg-gray-200 rounded" />
          </div>
          <div className="w-1/3 h-full p-1" style={{ backgroundColor: rightColor || '#f1f5f9' }}>
            <div className="h-1.5 w-full bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded" />
          </div>
        </div>
      );
    case "two-column-right":
      return (
        <div className={`${baseClasses} flex`}>
          <div className="w-1/3 h-full p-1 border-r border-border" style={{ backgroundColor: leftColor || '#f1f5f9' }}>
            <div className="h-1.5 w-full bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded" />
          </div>
          <div className="w-2/3 h-full p-1" style={{ backgroundColor: rightColor || '#ffffff' }}>
            <div className="h-2 w-1/2 bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded mb-0.5" />
            <div className="h-1 w-full bg-gray-200 rounded" />
          </div>
        </div>
      );
    case "sidebar-left":
      return (
        <div className={`${baseClasses} flex`}>
          <div className="w-1/4 h-full p-1 border-r border-border" style={{ backgroundColor: leftColor || '#1a365d' }}>
            <div className="h-4 w-full bg-white/30 rounded mb-1" />
            <div className="h-1 w-full bg-white/20 rounded" />
          </div>
          <div className="w-3/4 h-full p-1" style={{ backgroundColor: rightColor || '#ffffff' }}>
            <div className="h-2 w-1/2 bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded mb-0.5" />
            <div className="h-1 w-full bg-gray-200 rounded" />
          </div>
        </div>
      );
    case "sidebar-right":
      return (
        <div className={`${baseClasses} flex`}>
          <div className="w-3/4 h-full p-1 border-r border-border" style={{ backgroundColor: leftColor || '#ffffff' }}>
            <div className="h-2 w-1/2 bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded mb-0.5" />
            <div className="h-1 w-full bg-gray-200 rounded" />
          </div>
          <div className="w-1/4 h-full p-1" style={{ backgroundColor: rightColor || '#1a365d' }}>
            <div className="h-4 w-full bg-white/30 rounded mb-1" />
            <div className="h-1 w-full bg-white/20 rounded" />
          </div>
        </div>
      );
    case "modern-split":
      return (
        <div className={`${baseClasses} flex`}>
          <div className="w-1/2 h-full p-1" style={{ backgroundColor: leftColor || '#2c5282' }}>
            <div className="h-3 w-3/4 bg-white/30 rounded mb-1" />
            <div className="h-1 w-full bg-white/20 rounded mb-0.5" />
            <div className="h-1 w-2/3 bg-white/20 rounded" />
          </div>
          <div className="w-1/2 h-full p-1" style={{ backgroundColor: rightColor || '#ffffff' }}>
            <div className="h-2 w-1/2 bg-gray-300 rounded mb-1" />
            <div className="h-1 w-full bg-gray-200 rounded mb-0.5" />
            <div className="h-1 w-full bg-gray-200 rounded" />
          </div>
        </div>
      );
    default:
      return null;
  }
}
