import { AuditConfig } from './audit-config.model';

export const DEFAULT_SENSITIVE_FIELDS: string[] = [
  'password',
  'confirmPassword',
  'token',
  'accessToken',
  'refreshToken',
  'secret',
  'apiKey',
  'email',
  'phone',
  'mobile',
  'accountNumber',
  'cardNumber',
  'cvv',
  'ssn',
  'taxId'
];

export const DEFAULT_AUDIT_CONFIG: AuditConfig = {

  comparison: {
    mode: 'deep',
    arrays: {
      mode: 'index'
    },
    ignoreCase: false,
    ignoreFields: []
  },

  filtering: {
    enabled: false,
    searchPlaceholder: 'Search fields...',
    showStatusFilters: true,
    defaultStatus: 'all'
  },

  formatting: {
    dateFormat: 'locale',
    maxStringLength: 0
  },

  accessibility: {
    label: 'Audit change viewer',
    regionLabel: 'Audit changes',
    announceChanges: true
  },

  export: {
    enabled: false,
    formats: ['csv', 'json'],
    fileName: 'audit-changes'
  },

  masking: {
    enabled: true,
    useDefaultSensitiveFields: true,
    additionalFields: [],
    excludedFields: [],
    maskCharacter: '*',
    strategy: 'partial',
    visibleCharacters: 4,
    visibleStartCharacters: 0,
    visibleEndCharacters: 4
  },

  fields: {
    include: [],
    exclude: [],
    labels: {},
    order: []
  },

  display: {
    layout: 'side-by-side',
    showHeader: true,
    showStatus: true,
    showFieldNames: true,
    showUnchanged: false,
    showAdded: true,
    showRemoved: true,
    showModified: true,
    emptyValue: '-',
    title: 'Audit History',
    oldValueTitle: 'Previous Value',
    newValueTitle: 'Updated Value',
    showFieldCount: true
  },

  theme: {
    mode: 'light',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
    rowSpacing: '12px',

    colors: {
      primary: '#2563eb',
      modified: '#f59e0b',
      added: '#16a34a',
      removed: '#dc2626',
      unchanged: '#64748b',

      previousValue: '#fff7ed',
      updatedValue: '#eff6ff',

      headerBackground: '#f1f5f9',
      headerText: '#1e293b',

      border: '#e2e8f0',
      text: '#334155',
      mutedText: '#64748b',

      background: '#ffffff',
      cardBackground: '#ffffff'
    }
  },

  formatters: {}
};
