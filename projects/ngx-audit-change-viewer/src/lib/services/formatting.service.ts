
// import { Injectable } from '@angular/core';

// import {
//   AuditConfig
// } from '../models/audit-config.model';

// import {
//   MaskingService
// } from './masking.service';

// @Injectable({
//   providedIn: 'root'
// })
// export class FormattingService {

//   constructor(
//     private maskingService: MaskingService
//   ) {}

//   format(
//     value: unknown,
//     field: string,
//     config: AuditConfig
//   ): string {

//     if (value === null || value === undefined) {
//       return config.display?.emptyValue ?? '-';
//     }

//     const maskingConfig = config.masking;

//     if (
//       this.maskingService.shouldMask(
//         field,
//         maskingConfig
//       )
//     ) {

//       return this.maskingService.mask(
//         value,
//         field,
//         maskingConfig
//       );
//     }

//     const formatter = config.formatters?.[field];

//     if (formatter) {
//       return formatter(value);
//     }

//     if (typeof value === 'boolean') {
//       return value ? 'Yes' : 'No';
//     }

//     if (value instanceof Date) {

//       if (Number.isNaN(value.getTime())) {
//         return config.display?.emptyValue ?? '-';
//       }

//       return value.toLocaleDateString();
//     }

//     if (typeof value === 'number') {
//       return value.toLocaleString();
//     }

//     if (Array.isArray(value)) {
//       return value.map(item =>
//         this.formatSimpleValue(item)
//       ).join(', ');
//     }

//     if (typeof value === 'object') {
//       return JSON.stringify(value);
//     }

//     return String(value);
//   }

//   private formatSimpleValue(value: unknown): string {

//     if (value === null || value === undefined) {
//       return '';
//     }

//     if (typeof value === 'object') {
//       return JSON.stringify(value);
//     }

//     return String(value);
//   }
// }



import { Injectable } from '@angular/core';

import {
  AuditConfig
} from '../models/audit-config.model';

import {
  MaskingService
} from './masking.service';

import {
  isPlainObject
} from '../utils/object-utils';

@Injectable({
  providedIn: 'root'
})
export class FormattingService {

  constructor(
    private maskingService: MaskingService
  ) {}

  format(
    value: unknown,
    field: string,
    config: AuditConfig
  ): string {

    if (value === null || value === undefined) {
      return config.display?.emptyValue ?? '-';
    }

    if (
      this.maskingService.shouldMask(
        field,
        config.masking
      )
    ) {
      return this.maskingService.mask(
        value,
        field,
        config.masking
      );
    }

    const formatter = config.formatters?.[field];

    if (formatter) {
      return formatter(value);
    }

    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }

    if (value instanceof Date) {

      return Number.isNaN(value.getTime())
        ? config.display?.emptyValue ?? '-'
        : value.toLocaleDateString();
    }

    if (Array.isArray(value)) {

      return value.map((item, index) =>
        this.formatNested(
          item,
          `${field}.${index}`,
          config
        )
      ).join(', ');
    }

    if (isPlainObject(value)) {

      return JSON.stringify(
        this.sanitizeObject(value, field, config)
      );
    }

    if (typeof value === 'number') {
      return value.toLocaleString();
    }

    return String(value);
  }

  private formatNested(
    value: unknown,
    field: string,
    config: AuditConfig
  ): string {

    if (value === null || value === undefined) {
      return '';
    }

    if (
      this.maskingService.shouldMask(
        field,
        config.masking
      )
    ) {
      return this.maskingService.mask(
        value,
        field,
        config.masking
      );
    }

    if (Array.isArray(value)) {

      return value.map((item, index) =>
        this.formatNested(
          item,
          `${field}.${index}`,
          config
        )
      ).join(', ');
    }

    if (isPlainObject(value)) {

      return JSON.stringify(
        this.sanitizeObject(value, field, config)
      );
    }

    return String(value);
  }

  private sanitizeObject(
    value: Record<string, unknown>,
    prefix: string,
    config: AuditConfig
  ): Record<string, unknown> {

    const result: Record<string, unknown> = {};

    for (const [key, item] of Object.entries(value)) {

      const field = `${prefix}.${key}`;

      if (
        this.maskingService.shouldMask(
          field,
          config.masking
        )
      ) {

        result[key] = this.maskingService.mask(
          item,
          field,
          config.masking
        );

      } else if (Array.isArray(item)) {

        result[key] = item.map((child, index) =>
          this.sanitizeNestedValue(
            child,
            `${field}.${index}`,
            config
          )
        );

      } else if (isPlainObject(item)) {

        result[key] = this.sanitizeObject(
          item,
          field,
          config
        );

      } else {

        result[key] = item;

      }
    }

    return result;
  }

  private sanitizeNestedValue(
    value: unknown,
    field: string,
    config: AuditConfig
  ): unknown {

    if (this.maskingService.shouldMask(field, config.masking)) {
      return this.maskingService.mask(
        value,
        field,
        config.masking
      );
    }

    if (Array.isArray(value)) {
      return value.map((item, index) =>
        this.sanitizeNestedValue(
          item,
          `${field}.${index}`,
          config
        )
      );
    }

    if (isPlainObject(value)) {
      return this.sanitizeObject(value, field, config);
    }

    return value;
  }
}
