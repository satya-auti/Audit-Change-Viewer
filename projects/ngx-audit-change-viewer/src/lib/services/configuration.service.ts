import { Injectable } from '@angular/core';

import {
  AuditConfig,
  AuditThemeColors
} from '../models/audit-config.model';

import {
  DEFAULT_AUDIT_CONFIG
} from '../models/audit-defaults';

@Injectable({
  providedIn: 'root'
})
export class ConfigurationService {

  resolve(config?: AuditConfig): AuditConfig {

    const defaults = DEFAULT_AUDIT_CONFIG;

    return {
      comparison: {
        ...defaults.comparison,
        ...config?.comparison,
        arrays: {
          ...defaults.comparison?.arrays,
          ...config?.comparison?.arrays
        }
      },

      filtering: {
        ...defaults.filtering,
        ...config?.filtering
      },

      formatting: {
        ...defaults.formatting,
        ...config?.formatting
      },

      accessibility: {
        ...defaults.accessibility,
        ...config?.accessibility
      },

      export: {
        ...defaults.export,
        ...config?.export
      },

      masking: {
        ...defaults.masking,
        ...config?.masking
      },

      fields: {
        ...defaults.fields,
        ...config?.fields
      },

      display: {
        ...defaults.display,
        ...config?.display
      },

      theme: {
        ...defaults.theme,
        ...config?.theme,

        colors: {
          ...defaults.theme?.colors,
          ...config?.theme?.colors
        } as AuditThemeColors
      },

      formatters: {
        ...defaults.formatters,
        ...config?.formatters
      }
    };
  }
}
