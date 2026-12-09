export type AuditChangeStatus =
  | 'added'
  | 'removed'
  | 'modified'
  | 'unchanged';

export type AuditValueType =
  | 'array'
  | 'boolean'
  | 'date'
  | 'number'
  | 'object'
  | 'string'
  | 'null'
  | 'undefined'
  | 'other';

export interface AuditChange {
  /** Original property path, e.g. address.city */
  field: string;

  /** Display label */
  label: string;

  /** Previous value */
  oldValue: unknown;

  /** Updated value */
  newValue: unknown;

  /** Type of change */
  status: AuditChangeStatus;

  /** Runtime type of the previous or updated value */
  valueType?: AuditValueType;

  /** Parent path for nested and array changes */
  parentField?: string;

  /** Array index when this change belongs to an array */
  arrayIndex?: number;

  /** Optional stable identity for matched array items */
  identity?: string;
}
