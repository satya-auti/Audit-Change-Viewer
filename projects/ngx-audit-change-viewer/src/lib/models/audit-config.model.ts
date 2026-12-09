export type MaskingStrategy =
  | 'full'
  | 'partial'
  | 'custom';

export type AuditLayout =
  | 'side-by-side'
  | 'stacked';

export type AuditComparisonMode =
  | 'deep'
  | 'shallow';

export type AuditArrayMode =
  | 'index'
  | 'identity';

export type AuditExportFormat =
  | 'csv'
  | 'json';

export interface AuditArrayConfig {
  mode?: AuditArrayMode;
  identityField?: string;
}

export interface AuditComparisonConfig {
  mode?: AuditComparisonMode;
  arrays?: AuditArrayConfig;
  ignoreCase?: boolean;
  ignoreFields?: string[];
}

export interface AuditFilteringConfig {
  enabled?: boolean;
  searchPlaceholder?: string;
  showStatusFilters?: boolean;
  defaultStatus?: 'all' | 'added' | 'removed' | 'modified' | 'unchanged';
}

export interface AuditFormattingConfig {
  dateFormat?: 'locale' | 'iso' | 'date-only';
  locale?: string;
  maxStringLength?: number;
}

export interface AuditAccessibilityConfig {
  label?: string;
  announceChanges?: boolean;
  regionLabel?: string;
}

export interface AuditExportConfig {
  enabled?: boolean;
  formats?: AuditExportFormat[];
  fileName?: string;
}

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

  highlightTextDifferences?: boolean;

  expandableGroups?: boolean;

  initialExpandedDepth?: number;

  virtualScrollThreshold?: number;

  dense?: boolean;
}

export interface AuditConfig {
  comparison?: AuditComparisonConfig;

  filtering?: AuditFilteringConfig;

  formatting?: AuditFormattingConfig;

  accessibility?: AuditAccessibilityConfig;

  export?: AuditExportConfig;

  masking?: AuditMaskingConfig;

  fields?: AuditFieldsConfig;

  theme?: AuditThemeConfig;

  display?: AuditDisplayConfig;

  formatters?: Record<
    string,
    (value: unknown) => string
  >;
}
