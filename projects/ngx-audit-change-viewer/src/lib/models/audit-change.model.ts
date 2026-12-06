
export type AuditChangeStatus =
  | 'added'
  | 'removed'
  | 'modified'
  | 'unchanged';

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
}
