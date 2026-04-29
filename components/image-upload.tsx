"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Upload, X, User, AlignLeft, AlignCenter, AlignRight } from "lucide-react";
import type { ImagePosition } from "@/types/cv";

interface ImageUploadProps {
  value?: string;
  onChange: (value: string | undefined) => void;
  position?: ImagePosition;
  onPositionChange?: (position: ImagePosition) => void;
  className?: string;
}

export function ImageUpload({ value, onChange, position = 'left', onPositionChange, className }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      onChange(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const positionOptions: { value: ImagePosition; icon: React.ReactNode; label: string }[] = [
    { value: 'left', icon: <AlignLeft className="h-3 w-3" />, label: 'Left' },
    { value: 'center', icon: <AlignCenter className="h-3 w-3" />, label: 'Center' },
    { value: 'right', icon: <AlignRight className="h-3 w-3" />, label: 'Right' },
  ];

  return (
    <div className={className}>
      <div className="flex items-start gap-4">
        {value ? (
          <div className="relative inline-block">
            <img
              src={value}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-2 border-border"
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute -top-1 -right-1 h-6 w-6 rounded-full"
              onClick={() => onChange(undefined)}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        ) : (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => inputRef.current?.click()}
            className={`w-24 h-24 rounded-full border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${
              isDragging
                ? "border-primary bg-primary/10"
                : "border-border hover:border-primary/50"
            }`}
          >
            <User className="h-8 w-8 text-muted-foreground mb-1" />
            <span className="text-xs text-muted-foreground">Upload</span>
          </div>
        )}
        
        <div className="flex flex-col gap-2">
          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Profile Photo</p>
            <p className="text-xs">Upload a professional headshot</p>
          </div>
          
          {value && onPositionChange && (
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Position on CV</Label>
              <div className="flex gap-1">
                {positionOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onPositionChange(option.value)}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors ${
                      position === option.value
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground hover:bg-secondary/80"
                    }`}
                    title={option.label}
                  >
                    {option.icon}
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}

interface ContentImageUploadProps {
  onUpload: (imageUrl: string) => void;
}

export function ContentImageUpload({ onUpload }: ContentImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      onUpload(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
      className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors ${
        isDragging
          ? "border-primary bg-primary/10"
          : "border-border hover:border-primary/50"
      }`}
    >
      <Upload className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">
        Drop image here or click to upload
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
