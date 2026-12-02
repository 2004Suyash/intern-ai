"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCwIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const VIEW_SIZE = 240;
const OUT_SIZE = 256;

interface ImageCropperProps {
  imageSrc: string;
  onCancel: () => void;
  onConfirm: (croppedDataUrl: string) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function ImageCropper({ imageSrc, onCancel, onConfirm }: ImageCropperProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    if (!imageSrc.startsWith("data:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => {
      if (!active) return;
      imgRef.current = img;
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
      setZoom(1);
      setRotation(0);
      setOffset({ x: 0, y: 0 });
      setLoadError(null);
    };
    img.onerror = () => {
      if (!active) return;
      setLoadError("Unable to load this image for cropping.");
    };
    img.src = imageSrc;

    return () => {
      active = false;
    };
  }, [imageSrc]);

  const getBounds = useCallback(
    (nextZoom: number, nextRotation: number) => {
      if (!naturalSize) return { baseScale: 1, maxX: 0, maxY: 0 };
      const rotated = nextRotation % 180 !== 0;
      const effW = rotated ? naturalSize.h : naturalSize.w;
      const effH = rotated ? naturalSize.w : naturalSize.h;
      const baseScale = Math.max(VIEW_SIZE / effW, VIEW_SIZE / effH);
      const dispW = effW * baseScale * nextZoom;
      const dispH = effH * baseScale * nextZoom;
      return {
        baseScale,
        maxX: Math.max(0, (dispW - VIEW_SIZE) / 2),
        maxY: Math.max(0, (dispH - VIEW_SIZE) / 2),
      };
    },
    [naturalSize]
  );

  const handleZoomChange = (nextZoom: number) => {
    const clampedZoom = clamp(nextZoom, 1, 3);
    const { maxX, maxY } = getBounds(clampedZoom, rotation);
    setZoom(clampedZoom);
    setOffset((prev) => ({
      x: clamp(prev.x, -maxX, maxX),
      y: clamp(prev.y, -maxY, maxY),
    }));
  };

  const handleRotate = () => {
    const nextRot = (rotation + 90) % 360;
    const { maxX, maxY } = getBounds(zoom, nextRot);
    setRotation(nextRot);
    setOffset((prev) => ({
      x: clamp(prev.x, -maxX, maxX),
      y: clamp(prev.y, -maxY, maxY),
    }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const { maxX, maxY } = getBounds(zoom, rotation);
    setOffset({
      x: clamp(dragStartRef.current.ox + dx, -maxX, maxX),
      y: clamp(dragStartRef.current.oy + dy, -maxY, maxY),
    });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  const handleApplyCrop = () => {
    const img = imgRef.current;
    if (!img || !naturalSize) return;

    const canvas = document.createElement("canvas");
    canvas.width = OUT_SIZE;
    canvas.height = OUT_SIZE;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { baseScale } = getBounds(zoom, rotation);
    const ratio = OUT_SIZE / VIEW_SIZE;
    const drawScale = baseScale * zoom * ratio;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, OUT_SIZE, OUT_SIZE);
    ctx.save();
    ctx.translate(OUT_SIZE / 2 + offset.x * ratio, OUT_SIZE / 2 + offset.y * ratio);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.drawImage(
      img,
      (-naturalSize.w * drawScale) / 2,
      (-naturalSize.h * drawScale) / 2,
      naturalSize.w * drawScale,
      naturalSize.h * drawScale
    );
    ctx.restore();

    onConfirm(canvas.toDataURL("image/jpeg", 0.88));
  };

  const { baseScale } = getBounds(zoom, rotation);
  const displayWidth = naturalSize ? naturalSize.w * baseScale * zoom : VIEW_SIZE;
  const displayHeight = naturalSize ? naturalSize.h * baseScale * zoom : VIEW_SIZE;

  return (
    <div className="space-y-4">
      {loadError ? (
        <p className="text-xs font-medium text-destructive">{loadError}</p>
      ) : (
        <>
          <div className="flex flex-col items-center gap-2">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ width: VIEW_SIZE, height: VIEW_SIZE }}
              className="relative overflow-hidden rounded-2xl bg-neutral-950 select-none touch-none cursor-grab active:cursor-grabbing"
            >
              {naturalSize && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageSrc}
                  alt="Crop preview"
                  draggable={false}
                  style={{
                    width: displayWidth,
                    height: displayHeight,
                    maxWidth: "none",
                    maxHeight: "none",
                    transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg)`,
                  }}
                  className="pointer-events-none absolute left-1/2 top-1/2"
                />
              )}

              {/* Circular crop guide overlay */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-white/90"
                style={{ boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.52)" }}
              />
            </div>

            <p className="text-[11px] text-muted-foreground">
              Drag to reposition · Use slider to zoom
            </p>
          </div>

          {/* Zoom & Rotate controls */}
          <div className="flex items-center gap-2 rounded-xl border border-border/70 bg-muted/30 px-3 py-2">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => handleZoomChange(zoom - 0.15)}
              disabled={zoom <= 1}
              aria-label="Zoom out"
            >
              <ZoomOutIcon className="size-3.5" />
            </Button>

            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => handleZoomChange(Number(e.target.value))}
              aria-label="Zoom level"
              className="flex-1 accent-primary cursor-pointer"
            />

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => handleZoomChange(zoom + 0.15)}
              disabled={zoom >= 3}
              aria-label="Zoom in"
            >
              <ZoomInIcon className="size-3.5" />
            </Button>

            <div className="h-4 w-px bg-border/80" />

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={handleRotate}
              aria-label="Rotate 90 degrees"
              title="Rotate 90°"
            >
              <RotateCwIcon className="size-3.5" />
            </Button>
          </div>
        </>
      )}

      <div className="flex justify-end gap-2 pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Back
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={!naturalSize || Boolean(loadError)}
          onClick={handleApplyCrop}
          className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Apply Crop
        </Button>
      </div>
    </div>
  );
}
