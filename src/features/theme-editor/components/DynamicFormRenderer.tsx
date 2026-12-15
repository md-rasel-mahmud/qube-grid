"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { FormFieldSchema } from "@/features/theme-editor/types/form";
import { ColorPickerField } from "./fields/ColorPickerField";
import { ImageUploadField } from "./fields/ImageUploadField";
import { NumberStepperField } from "./fields/NumberStepperField";

interface DynamicFormRendererProps<TValues extends Record<string, unknown>> {
  fields: FormFieldSchema<TValues>[];
  values: TValues;
  onChange: <K extends keyof TValues>(key: K, value: TValues[K]) => void;
}

/**
 * Reusable schema-driven form renderer that maps typed FormFieldSchema definitions
 * onto shadcn Field controls (text, textarea, url, color, select, switch, number, image).
 */
export function DynamicFormRenderer<TValues extends Record<string, unknown>>({
  fields,
  values,
  onChange,
}: DynamicFormRendererProps<TValues>) {
  return (
    <FieldGroup>
      {fields.map((field) => {
        const fieldId = `field-${field.key}`;
        const rawValue = values[field.key];

        if (field.type === "switch") {
          return (
            <Field
              key={field.key}
              orientation="horizontal"
              className="rounded-lg border bg-muted/40 px-3.5 py-2.5"
            >
              <FieldContent>
                <FieldLabel htmlFor={fieldId}>{field.label}</FieldLabel>
                {field.description && (
                  <FieldDescription>{field.description}</FieldDescription>
                )}
              </FieldContent>
              <Switch
                id={fieldId}
                checked={Boolean(rawValue)}
                onCheckedChange={(next) =>
                  onChange(field.key, next as TValues[typeof field.key])
                }
              />
            </Field>
          );
        }

        return (
          <Field key={field.key}>
            <div className="flex items-center justify-between gap-2">
              <FieldLabel htmlFor={fieldId}>{field.label}</FieldLabel>
              {field.type === "number" && (
                <Badge variant="secondary">
                  {String(rawValue ?? field.min ?? 1)}
                </Badge>
              )}
            </div>

            {(field.type === "text" || field.type === "url") && (
              <Input
                id={fieldId}
                type={field.type === "url" ? "url" : "text"}
                value={String(rawValue ?? "")}
                placeholder={field.placeholder}
                onChange={(e) =>
                  onChange(field.key, e.target.value as TValues[typeof field.key])
                }
              />
            )}

            {field.type === "currency" && (
              <Input
                id={fieldId}
                type="number"
                min={field.min ?? 0}
                value={Number(rawValue ?? 0)}
                placeholder={field.placeholder}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  onChange(
                    field.key,
                    (Number.isNaN(parsed) ? 0 : Math.max(0, parsed)) as TValues[typeof field.key]
                  );
                }}
              />
            )}

            {field.type === "textarea" && (
              <Textarea
                id={fieldId}
                rows={3}
                value={String(rawValue ?? "")}
                placeholder={field.placeholder}
                onChange={(e) =>
                  onChange(field.key, e.target.value as TValues[typeof field.key])
                }
              />
            )}

            {field.type === "select" && field.options && (
              <Select
                items={field.options}
                value={String(rawValue ?? "")}
                onValueChange={(nextValue) => {
                  if (nextValue !== null) {
                    onChange(field.key, nextValue as TValues[typeof field.key]);
                  }
                }}
              >
                <SelectTrigger id={fieldId} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {field.options.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}

            {field.type === "color" && (
              <ColorPickerField
                id={fieldId}
                label={field.label}
                value={String(rawValue ?? "")}
                presets={field.presets}
                onChange={(nextHex) =>
                  onChange(field.key, nextHex as TValues[typeof field.key])
                }
              />
            )}

            {field.type === "number" && (
              <NumberStepperField
                id={fieldId}
                label={field.label}
                value={Number(rawValue ?? field.min ?? 1)}
                min={field.min}
                max={field.max}
                step={field.step}
                onChange={(nextNum) =>
                  onChange(field.key, nextNum as TValues[typeof field.key])
                }
              />
            )}

            {field.type === "image" && (
              <ImageUploadField
                id={fieldId}
                value={String(rawValue ?? "")}
                placeholder={field.placeholder}
                onChange={(nextUrl) =>
                  onChange(field.key, nextUrl as TValues[typeof field.key])
                }
              />
            )}

            {field.description && (
              <FieldDescription>{field.description}</FieldDescription>
            )}
          </Field>
        );
      })}
    </FieldGroup>
  );
}
