export type FieldType =
  | "text"
  | "textarea"
  | "url"
  | "color"
  | "select"
  | "switch"
  | "number"
  | "currency"
  | "image";

export interface SelectOption {
  label: string;
  value: string;
  description?: string;
}

export interface FormFieldSchema<TValues extends Record<string, unknown>> {
  key: keyof TValues & string;
  label: string;
  type: FieldType;
  placeholder?: string;
  description?: string;
  options?: SelectOption[];
  min?: number;
  max?: number;
  step?: number;
  presets?: string[];
}
