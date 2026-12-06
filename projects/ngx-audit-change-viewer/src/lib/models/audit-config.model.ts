
export type MaskingStrategy =
  | 'full'
  | 'partial'
  | 'custom';

export type AuditLayout =
  | 'side-by-side'
  | 'stacked';

export interface AuditMaskingConfig {
  enabled?: boolean;

  useDefaultSensitiveFields?: boolean;

  additionalFields?: string[];

  excludedFields?: string[];

  maskCharacter?: string;

  strategy?: MaskingStrategy;

  visibleCharacters?: number;

  visibleStartCharacters?: number;

  visibleEndCharacters?: number;

  customMaskers?: Record<
    string,
    (value: unknown) => string
  >;
}

export interface AuditFieldsConfig {
  include?: string[];

  exclude?: string[];

  labels?: Record<string, string>;

  order?: string[];
}

export interface AuditThemeColors {
  primary?: string;

  modified?: string;

  added?: string;

  removed?: string;

  unchanged?: string;

  previousValue?: string;

  updatedValue?: string;

  headerBackground?: string;

  headerText?: string;

  border?: string;

  text?: string;

  mutedText?: string;

  background?: string;

  cardBackground?: string;
}

export interface AuditThemeConfig {
  mode?: 'light' | 'dark';

  colors?: AuditThemeColors;

  borderRadius?: string;

  fontSize?: string;

  fontFamily?: string;

  rowSpacing?: string;
}

export interface AuditDisplayConfig {
  layout?: AuditLayout;

  showHeader?: boolean;

  showStatus?: boolean;

  showFieldNames?: boolean;

  showUnchanged?: boolean;

  showAdded?: boolean;

  showRemoved?: boolean;

  showModified?: boolean;

  emptyValue?: string;

  title?: string;

  oldValueTitle?: string;

  newValueTitle?: string;

  showFieldCount?: boolean;
}

export interface AuditConfig {
  masking?: AuditMaskingConfig;

  fields?: AuditFieldsConfig;

  theme?: AuditThemeConfig;

  display?: AuditDisplayConfig;

  formatters?: Record<
    string,
    (value: unknown) => string
  >;
}
