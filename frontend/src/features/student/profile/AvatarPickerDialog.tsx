"use client";

import { useRef, useState } from "react";
import {
  CameraIcon,
  CheckIcon,
  CropIcon,
  RotateCcwIcon,
  UploadIcon,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ImageCropper } from "./ImageCropper";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/formatters";

interface AvatarPreset {
  id: string;
  label: string;
  dataUrl: string;
}

function makeAvatarSvg(bg1: string, bg2: string, skin: string, hair: string, shirt: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="64" fill="url(#g)"/>
    <path d="M24 128c4-24 22-36 40-36s36 12 40 36" fill="${shirt}"/>
    <circle cx="64" cy="54" r="24" fill="${skin}"/>
    <path d="M40 52c0-17 11-28 24-28s24 11 24 28c-5-8-14-12-24-12s-19 4-24 12z" fill="${hair}"/>
    <circle cx="55" cy="56" r="2.6" fill="#1e293b"/>
    <circle cx="73" cy="56" r="2.6" fill="#1e293b"/>
    <path d="M57 67c4 4 10 4 14 0" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const AVATAR_PRESETS: AvatarPreset[] = [
  { id: "amber",   label: "Amber",   dataUrl: makeAvatarSvg("#fff7ed", "#fed7aa", "#f5cba7", "#1e293b", "#f97316") },
  { id: "indigo",  label: "Indigo",  dataUrl: makeAvatarSvg("#eef2ff", "#c7d2fe", "#f3c6a5", "#312e81", "#4f46e5") },
  { id: "emerald", label: "Emerald", dataUrl: makeAvatarSvg("#ecfdf5", "#a7f3d0", "#e8b490", "#0f172a", "#10b981") },
  { id: "sky",     label: "Sky",     dataUrl: makeAvatarSvg("#f0f9ff", "#bae6fd", "#f6d2b8", "#334155", "#0284c7") },
  { id: "violet",  label: "Violet",  dataUrl: makeAvatarSvg("#f5f3ff", "#ddd6fe", "#dca684", "#1e1b4b", "#7c3aed") },
  { id: "rose",    label: "Rose",    dataUrl: makeAvatarSvg("#fff1f2", "#fecdd3", "#f7d5bd", "#3b1d2e", "#e11d48") },
  { id: "teal",    label: "Teal",    dataUrl: makeAvatarSvg("#f0fdfa", "#99f6e4", "#d9a07b", "#134e4a", "#0d9488") },
  { id: "slate",   label: "Slate",   dataUrl: makeAvatarSvg("#f8fafc", "#cbd5e1", "#eac09e", "#0f172a", "#334155") },
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

interface AvatarPickerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentAvatar?: string;
  fullName: string;
  onSave: (avatarUrl: string) => Promise<void> | void;
}

export function AvatarPickerDialog({
  open,
  onOpenChange,
  currentAvatar,
  fullName,
  onSave,
}: AvatarPickerDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState<string>(currentAvatar ?? "");
  const [cropSource, setCropSource] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPreset = AVATAR_PRESETS.some((p) => p.dataUrl === selected);
  const canCropSelected = Boolean(selected) && !isPreset;

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setSelected(currentAvatar ?? "");
      setCropSource(null);
      setError(null);
    }
    onOpenChange(nextOpen);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a PNG, JPG, or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5 MB.");
      return;
    }

    try {
      setError(null);
      const dataUrl = await readFileAsDataUrl(file);
      setCropSource(dataUrl);
    } catch {
      setError("Unable to read selected image.");
    }
  };

  const handleApply = async () => {
    setSaving(true);
    try {
      await onSave(selected);
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base font-semibold">
            {cropSource ? (
              <>
                <CropIcon className="size-4 text-primary" />
                Crop Profile Photo
              </>
            ) : (
              <>
                <CameraIcon className="size-4 text-primary" />
                Change Profile Avatar
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {cropSource ? (
          <ImageCropper
            imageSrc={cropSource}
            onCancel={() => setCropSource(null)}
            onConfirm={(croppedUrl) => {
              setSelected(croppedUrl);
              setCropSource(null);
            }}
          />
        ) : (
          <>
            <div className="space-y-5">
              {/* Live Preview + Upload / Crop / Reset */}
              <div className="flex items-center gap-4 rounded-xl border border-border/70 bg-muted/30 p-3.5">
                <Avatar className="size-16 shrink-0 ring-2 ring-primary/20">
                  {selected && <AvatarImage src={selected} alt={fullName} />}
                  <AvatarFallback className="text-lg font-bold bg-primary/10 text-primary">
                    {initials(fullName)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-wrap gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 rounded-lg text-xs"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <UploadIcon className="size-3.5" />
                    Upload Photo
                  </Button>
                  {canCropSelected && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-8 gap-1.5 rounded-lg text-xs"
                      onClick={() => setCropSource(selected)}
                    >
                      <CropIcon className="size-3.5" />
                      Crop
                    </Button>
                  )}
                  {selected && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-1.5 rounded-lg text-xs text-muted-foreground"
                      onClick={() => setSelected("")}
                    >
                      <RotateCcwIcon className="size-3.5" />
                      Use Initials
                    </Button>
                  )}
                </div>
              </div>

              {error && <p className="text-xs font-medium text-destructive">{error}</p>}

              {/* Preset Avatars */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Or choose an avatar</p>
                <div className="grid grid-cols-4 gap-3">
                  {AVATAR_PRESETS.map((preset) => {
                    const isActive = selected === preset.dataUrl;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setError(null);
                          setSelected(preset.dataUrl);
                        }}
                        title={preset.label}
                        className={cn(
                          "relative flex items-center justify-center rounded-xl border p-1.5 transition-all cursor-pointer",
                          isActive
                            ? "border-primary bg-primary/10 ring-2 ring-primary/25"
                            : "border-border/70 hover:border-primary/40 hover:bg-muted/40"
                        )}
                      >
                        <Avatar className="size-12">
                          <AvatarImage src={preset.dataUrl} alt={preset.label} />
                          <AvatarFallback>{initials(fullName)}</AvatarFallback>
                        </Avatar>
                        {isActive && (
                          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                            <CheckIcon className="size-2.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <DialogFooter className="mt-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={saving}
                onClick={handleApply}
                className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {saving ? "Saving..." : "Save Avatar"}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
