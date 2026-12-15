"use client";

import React, { useRef, useState } from "react";
import { ImageIcon, Trash2Icon, UploadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/lib/i18n/I18nContext";
import {
  readImageAsDataUrl,
  validateImageFile,
} from "@/features/theme-editor/services/imageUploadService";

interface ImageUploadFieldProps {
  id: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

/**
 * Hybrid media input supporting external URLs and local file selection via
 * imageUploadService (no backend upload API required), with live thumbnail preview.
 */
export function ImageUploadField({
  id,
  value,
  placeholder,
  onChange,
}: ImageUploadFieldProps) {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [imgBroken, setImgBroken] = useState(false);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      setError(t(`imageUpload.${validationError}`));
      return;
    }

    setError(null);
    setImgBroken(false);

    try {
      const dataUrl = await readImageAsDataUrl(file);
      onChange(dataUrl);
    } catch {
      setError(t("imageUpload.readError"));
    }
  };

  const isDataUrl = value.startsWith("data:image/");

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Input
          id={id}
          type="text"
          value={isDataUrl ? t("imageUpload.localFile") : value}
          readOnly={isDataUrl}
          onChange={(e) => {
            setError(null);
            setImgBroken(false);
            onChange(e.target.value);
          }}
          placeholder={placeholder}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label={t("imageUpload.uploadAria")}
        />

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
        >
          <UploadIcon data-icon="inline-start" />
          {t("imageUpload.upload")}
        </Button>
      </div>

      {error && <FieldError>{error}</FieldError>}

      {value && (
        <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted/40 p-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-background p-0.5">
              {imgBroken ? (
                <ImageIcon className="size-4 text-muted-foreground" />
              ) : (
                <img
                  src={value}
                  alt={t("imageUpload.localPreviewTitle")}
                  onError={() => setImgBroken(true)}
                  className="size-full object-contain"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-foreground">
                {isDataUrl
                  ? t("imageUpload.localPreviewTitle")
                  : t("imageUpload.externalUrlTitle")}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {imgBroken
                  ? t("imageUpload.loadFailed")
                  : isDataUrl
                    ? t("imageUpload.storedLocally")
                    : value}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => {
              setImgBroken(false);
              setError(null);
              onChange("");
            }}
            aria-label={t("imageUpload.clearImage")}
          >
            <Trash2Icon />
          </Button>
        </div>
      )}
    </div>
  );
}
