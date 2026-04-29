"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { GripVertical, Layers, Eye, EyeOff } from "lucide-react";
import type { CVSection } from "@/types/cv";

interface SectionManagerProps {
  sections: CVSection[];
  onChange: (sections: CVSection[]) => void;
}

export function SectionManager({ sections, onChange }: SectionManagerProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (dropIndex: number) => {
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const newSections = [...sections];
    const [draggedItem] = newSections.splice(draggedIndex, 1);
    newSections.splice(dropIndex, 0, draggedItem);
    onChange(newSections);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const toggleVisibility = (id: string) => {
    onChange(
      sections.map((section) =>
        section.id === id ? { ...section, visible: !section.visible } : section
      )
    );
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 border-border text-foreground hover:bg-secondary"
        >
          <Layers className="h-4 w-4" />
          <span>Sections</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 bg-card border-border" align="end">
        <div className="space-y-2">
          <div className="pb-2 border-b border-border">
            <h4 className="font-medium text-foreground text-sm">
              Manage Sections
            </h4>
            <p className="text-xs text-muted-foreground mt-1">
              Drag to reorder, click eye to toggle visibility
            </p>
          </div>

          <div className="space-y-1">
            {sections.map((section, index) => (
              <div
                key={section.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={() => handleDrop(index)}
                onDragEnd={handleDragEnd}
                className={`flex items-center gap-2 p-2 rounded-md transition-all cursor-move ${
                  draggedIndex === index
                    ? "opacity-50 bg-secondary"
                    : dragOverIndex === index
                    ? "bg-primary/20 border-2 border-dashed border-primary"
                    : "bg-secondary/50 hover:bg-secondary"
                }`}
              >
                <GripVertical className="h-4 w-4 text-muted-foreground shrink-0" />
                <span
                  className={`flex-1 text-sm ${
                    section.visible
                      ? "text-foreground"
                      : "text-muted-foreground line-through"
                  }`}
                >
                  {section.label}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleVisibility(section.id);
                  }}
                  className={`p-1 rounded transition-colors ${
                    section.visible
                      ? "text-primary hover:bg-primary/20"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {section.visible ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
