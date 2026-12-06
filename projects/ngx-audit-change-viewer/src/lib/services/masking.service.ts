
import { Injectable } from '@angular/core';

import {
  AuditMaskingConfig
} from '../models/audit-config.model';

import {
  DEFAULT_SENSITIVE_FIELDS
} from '../models/audit-defaults';

@Injectable({
  providedIn: 'root'
})
export class MaskingService {

  shouldMask(
    field: string,
    config?: AuditMaskingConfig
  ): boolean {

    if (config?.enabled === false) {
      return false;
    }

    const excluded = config?.excludedFields ?? [];

    if (this.matchesField(field, excluded)) {
      return false;
    }

    const defaults =
      config?.useDefaultSensitiveFields === false
        ? []
        : DEFAULT_SENSITIVE_FIELDS;

    const additional = config?.additionalFields ?? [];

    const sensitiveFields = [
      ...defaults,
      ...additional
    ];

    return this.matchesField(field, sensitiveFields);
  }

  mask(
    value: unknown,
    field: string,
    config?: AuditMaskingConfig
  ): string {

    if (value === null || value === undefined) {
      return '';
    }

    const customMasker = config?.customMaskers?.[field];

    if (customMasker) {
      return customMasker(value);
    }

    const text = String(value);

    const character = config?.maskCharacter ?? '*';

    if (config?.strategy === 'custom') {
      return character.repeat(text.length);
    }

    if (config?.strategy === 'full') {
      return character.repeat(text.length);
    }

    const start = Math.max(
      0,
      Math.min(
        config?.visibleStartCharacters ?? 0,
        text.length
      )
    );

    const end = Math.max(
      0,
      Math.min(
        config?.visibleEndCharacters ??
          config?.visibleCharacters ??
          4,
        text.length - start
      )
    );

    const maskedLength = text.length - start - end;

    return (
      text.slice(0, start) +
      character.repeat(maskedLength) +
      (end > 0 ? text.slice(-end) : '')
    );
  }

  private matchesField(
    field: string,
    configuredFields: string[]
  ): boolean {

    const normalizedField = field.toLowerCase();

    return configuredFields.some(configured => {

      const normalized = configured.toLowerCase();

      return (
        normalizedField === normalized ||
        normalizedField.endsWith(`.${normalized}`)
      );
    });
  }
}
