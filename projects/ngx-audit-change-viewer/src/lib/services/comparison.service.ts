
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
      changes
    );

    return this.applyConfiguration(changes, config);
  }

  private compareObjects(
    previous: unknown,
    current: unknown,
    prefix: string,
    changes: AuditChange[]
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

      const oldExists =
        Object.prototype.hasOwnProperty.call(oldObject, key);

      const newExists =
        Object.prototype.hasOwnProperty.call(newObject, key);

      const oldValue = oldObject[key];

      const newValue = newObject[key];

      // Both values are objects.
      // Recursively compare nested properties.
      if (
        oldExists &&
        newExists &&
        isPlainObject(oldValue) &&
        isPlainObject(newValue)
      ) {

        this.compareObjects(
          oldValue,
          newValue,
          field,
          changes
        );

        continue;
      }

      let status: AuditChange['status'];

      if (!oldExists && newExists) {

        status = 'added';

      } else if (oldExists && !newExists) {

        status = 'removed';

      } else if (!areEqual(oldValue, newValue)) {

        status = 'modified';

      } else {

        status = 'unchanged';

      }

      changes.push({

        field,

        label: field,

        oldValue: oldValue,

        newValue: newValue,

        status

      });
    }
  }

  private applyConfiguration(
    changes: AuditChange[],
    config: AuditConfig
  ): AuditChange[] {

    const fields = config.fields;

    let result = changes;

    if (fields?.include?.length) {

      result = result.filter(item =>
        fields.include!.some(field =>
          this.matchesField(item.field, field)
        )
      );

    }

    if (fields?.exclude?.length) {

      result = result.filter(item =>
        !fields.exclude!.some(field =>
          this.matchesField(item.field, field)
        )
      );

    }

    const display = config.display;

    result = result.filter(item => {

      switch (item.status) {

        case 'added':
          return display?.showAdded !== false;

        case 'removed':
          return display?.showRemoved !== false;

        case 'modified':
          return display?.showModified !== false;

        case 'unchanged':
          return display?.showUnchanged === true;

        default:
          return true;
      }
    });

    const order = fields?.order ?? [];

    if (order.length) {

      const orderMap = new Map(
        order.map((field, index) => [field, index])
      );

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

  private matchesField(
    actualField: string,
    configuredField: string
  ): boolean {

    return (
      actualField === configuredField ||
      actualField.startsWith(`${configuredField}.`)
    );
  }
}
