
import { Injectable } from '@angular/core';

import {
  AuditConfig
} from '../models/audit-config.model';

import {
  MaskingService
} from './masking.service';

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

    const maskingConfig = config.masking;

    if (
      this.maskingService.shouldMask(
        field,
        maskingConfig
      )
    ) {

      return this.maskingService.mask(
        value,
        field,
        maskingConfig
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

      if (Number.isNaN(value.getTime())) {
        return config.display?.emptyValue ?? '-';
      }

      return value.toLocaleDateString();
    }

    if (typeof value === 'number') {
      return value.toLocaleString();
    }

    if (Array.isArray(value)) {
      return value.map(item =>
        this.formatSimpleValue(item)
      ).join(', ');
    }

    if (typeof value === 'object') {
      return JSON.stringify(value);
    }

    return String(value);
  }

  private formatSimpleValue(value: unknown): string {

    if (value === null || value === undefined) {
      return '';
    }

    if (typeof value === 'object') {
      return JSON.stringify(value);
    }

    return String(value);
  }
}
