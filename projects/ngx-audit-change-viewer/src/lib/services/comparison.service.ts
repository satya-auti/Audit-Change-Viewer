import { Injectable } from '@angular/core';

import {
  AuditChange
} from '../models/audit-change.model';

import {
  AuditConfig
} from '../models/audit-config.model';

import {
  areEqual,
  isPlainObject
} from '../utils/object-utils';

@Injectable({
  providedIn: 'root'
})
export class ComparisonService {

  compare(
    previous: Record<string, unknown> | null | undefined,
    current: Record<string, unknown> | null | undefined,
    config: AuditConfig
  ): AuditChange[] {

    const changes: AuditChange[] = [];

    this.compareObjects(
      previous,
      current,
      '',
      changes,
      config
    );

    return this.applyConfiguration(changes, config);
  }

  private compareObjects(
    previous: unknown,
    current: unknown,
    prefix: string,
    changes: AuditChange[],
    config?: AuditConfig
  ): void {

    const oldObject = isPlainObject(previous)
      ? previous
      : {};

    const newObject = isPlainObject(current)
      ? current
      : {};

    const keys = new Set([
      ...Object.keys(oldObject),
      ...Object.keys(newObject)
    ]);

    for (const key of keys) {

      const field = prefix
        ? `${prefix}.${key}`
        : key;

      if (this.shouldIgnoreField(field, config)) {
        continue;
      }

      const oldExists =
        Object.prototype.hasOwnProperty.call(oldObject, key);

      const newExists =
        Object.prototype.hasOwnProperty.call(newObject, key);

      const oldValue = oldObject[key];

      const newValue = newObject[key];

      if (
        oldExists &&
        newExists &&
        Array.isArray(oldValue) &&
        Array.isArray(newValue)
      ) {
        this.compareArrays(oldValue, newValue, field, changes, config);
        continue;
      }

      if (
        oldExists &&
        newExists &&
        isPlainObject(oldValue) &&
        isPlainObject(newValue) &&
        config?.comparison?.mode !== 'shallow'
      ) {

        this.compareObjects(
          oldValue,
          newValue,
          field,
          changes,
          config
        );

        continue;
      }

      let status: AuditChange['status'];

      if (!oldExists && newExists) {

        status = 'added';

      } else if (oldExists && !newExists) {

        status = 'removed';

      } else if (!this.valuesAreEqual(oldValue, newValue, config)) {

        status = 'modified';

      } else {

        status = 'unchanged';

      }

      changes.push({
        field,
        label: field,
        oldValue: oldValue,
        newValue: newValue,
        status,
        valueType: this.getValueType(status === 'added' ? newValue : oldValue),
        parentField: prefix || undefined
      });
    }
  }

  private compareArrays(
    previous: unknown[],
    current: unknown[],
    field: string,
    changes: AuditChange[],
    config?: AuditConfig
  ): void {

    if (config?.comparison?.arrays?.mode === 'identity') {
      this.compareArraysByIdentity(previous, current, field, changes, config);
      return;
    }

    const length = Math.max(previous.length, current.length);

    for (let index = 0; index < length; index++) {

      const itemField = `${field}[${index}]`;
      const oldExists = index < previous.length;
      const newExists = index < current.length;

      if (
        oldExists &&
        newExists &&
        isPlainObject(previous[index]) &&
        isPlainObject(current[index])
      ) {
        this.compareObjects(previous[index], current[index], itemField, changes, config);
        continue;
      }

      if (
        oldExists &&
        newExists &&
        Array.isArray(previous[index]) &&
        Array.isArray(current[index])
      ) {
        this.compareArrays(previous[index] as unknown[], current[index] as unknown[], itemField, changes, config);
        continue;
      }

      let status: AuditChange['status'];

      if (!oldExists && newExists) status = 'added';
      else if (oldExists && !newExists) status = 'removed';
      else if (!this.valuesAreEqual(previous[index], current[index], config)) status = 'modified';
      else status = 'unchanged';

      changes.push({
        field: itemField,
        label: itemField,
        oldValue: oldExists ? previous[index] : undefined,
        newValue: newExists ? current[index] : undefined,
        status,
        valueType: this.getValueType(status === 'added' ? current[index] : previous[index]),
        parentField: field,
        arrayIndex: index
      });
    }
  }

  private compareArraysByIdentity(
    previous: unknown[],
    current: unknown[],
    field: string,
    changes: AuditChange[],
    config?: AuditConfig
  ): void {

    const identityField = config?.comparison?.arrays?.identityField;

    if (!identityField) {
      this.compareArrays(previous, current, field, changes, {
        ...config,
        comparison: {
          ...config?.comparison,
          arrays: { mode: 'index' }
        }
      });
      return;
    }

    const identity = (value: unknown): string | undefined =>
      isPlainObject(value) ? String(value[identityField]) : undefined;

    const oldByIdentity = new Map<string, unknown>();
    const newByIdentity = new Map<string, unknown>();

    previous.forEach(value => {
      const key = identity(value);
      if (key !== undefined) oldByIdentity.set(key, value);
    });

    current.forEach((value, index) => {
      const key = identity(value);
      if (key !== undefined) newByIdentity.set(key, value);
    });

    const keys = new Set([...oldByIdentity.keys(), ...newByIdentity.keys()]);

    for (const key of keys) {
      const oldValue = oldByIdentity.get(key);
      const newValue = newByIdentity.get(key);
      const itemField = `${field}.${identityField}:${key}`;
      let status: AuditChange['status'];

      if (oldValue === undefined) status = 'added';
      else if (newValue === undefined) status = 'removed';
      else if (!this.valuesAreEqual(oldValue, newValue, config)) status = 'modified';
      else status = 'unchanged';

      if (isPlainObject(oldValue) && isPlainObject(newValue)) {
        this.compareObjects(oldValue, newValue, itemField, changes, config);
        continue;
      }

      changes.push({
        field: itemField,
        label: itemField,
        oldValue,
        newValue,
        status,
        valueType: this.getValueType(status === 'added' ? newValue : oldValue),
        parentField: field,
        identity: key
      });
    }
  }

  private valuesAreEqual(
    first: unknown,
    second: unknown,
    config?: AuditConfig
  ): boolean {

    if (config?.comparison?.ignoreCase &&
      typeof first === 'string' && typeof second === 'string') {
      return first.toLocaleLowerCase() === second.toLocaleLowerCase();
    }

    return areEqual(first, second);
  }

  private shouldIgnoreField(field: string, config?: AuditConfig): boolean {

    return (config?.comparison?.ignoreFields ?? []).some(ignored =>
      ignored === field || field.startsWith(`${ignored}.`) || field.startsWith(`${ignored}[`)
    );
  }

  private getValueType(value: unknown): AuditChange['valueType'] {

    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (Array.isArray(value)) return 'array';
    if (value instanceof Date) return 'date';
    if (typeof value === 'number') return 'number';
    if (typeof value === 'boolean') return 'boolean';
    if (typeof value === 'string') return 'string';
    if (isPlainObject(value)) return 'object';
    return 'other';
  }

  private applyConfiguration(
    changes: AuditChange[],
    config: AuditConfig
  ): AuditChange[] {

    const fields = config.fields;
    let result = changes;

    if (fields?.include?.length) {
      result = result.filter(item =>
        fields.include!.some(field => this.matchesField(item.field, field))
      );
    }

    if (fields?.exclude?.length) {
      result = result.filter(item =>
        !fields.exclude!.some(field => this.matchesField(item.field, field))
      );
    }

    const display = config.display;
    result = result.filter(item => {
      switch (item.status) {
        case 'added': return display?.showAdded !== false;
        case 'removed': return display?.showRemoved !== false;
        case 'modified': return display?.showModified !== false;
        case 'unchanged': return display?.showUnchanged === true;
        default: return true;
      }
    });

    const order = fields?.order ?? [];
    if (order.length) {
      const orderMap = new Map(order.map((field, index) => [field, index]));
      result = [...result].sort((a, b) => {
        const indexA = orderMap.get(a.field) ?? Number.MAX_SAFE_INTEGER;
        const indexB = orderMap.get(b.field) ?? Number.MAX_SAFE_INTEGER;
        return indexA - indexB;
      });
    }

    return result.map(item => ({
      ...item,
      label: fields?.labels?.[item.field] ?? item.field
    }));
  }

  private matchesField(actualField: string, configuredField: string): boolean {
    return actualField === configuredField ||
      actualField.startsWith(`${configuredField}.`) ||
      actualField.startsWith(`${configuredField}[`);
  }
}
