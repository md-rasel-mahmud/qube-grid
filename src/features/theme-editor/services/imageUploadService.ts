import { MAX_UPLOAD_IMAGE_BYTES } from "@/features/theme-editor/data/editorPresets";

export type ImageValidationError = "invalidType" | "tooLarge";

/**
 * Validates a locally selected image file before reading it into memory.
 */
export function validateImageFile(file: File): ImageValidationError | null {
  if (!file.type.startsWith("image/")) {
    return "invalidType";
  }
  if (file.size > MAX_UPLOAD_IMAGE_BYTES) {
    return "tooLarge";
  }
  return null;
}

/**
 * Reads an image File into a base64 data URL for instant client-side preview
 * without requiring a backend upload API.
 */
export function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("readError"));
      }
    };
    reader.onerror = () => reject(new Error("readError"));
    reader.readAsDataURL(file);
  });
}
