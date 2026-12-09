import { TestBed } from '@angular/core/testing';

import { ComparisonService } from './comparison.service';

import { DEFAULT_AUDIT_CONFIG } from '../models/audit-defaults';

describe('ComparisonService', () => {

  let service: ComparisonService;

  beforeEach(() => {

    TestBed.configureTestingModule({});

    service = TestBed.inject(ComparisonService);

  });

  it('should be created', () => {

    expect(service).toBeTruthy();

  });

  it('should detect modified fields', () => {

    const oldData = {
      name: 'John'
    };

    const newData = {
      name: 'John Smith'
    };

    const result = service.compare(
      oldData,
      newData,
      DEFAULT_AUDIT_CONFIG
    );

    expect(result[0].status).toBe('modified');

  });

  it('should detect added fields', () => {

    const oldData = {};

    const newData = {
      city: 'Pune'
    };

    const result = service.compare(
      oldData,
      newData,
      DEFAULT_AUDIT_CONFIG
    );

    expect(result[0].status).toBe('added');

  });

  it('should detect removed fields', () => {

    const oldData = {
      city: 'Pune'
    };

    const newData = {};

    const result = service.compare(
      oldData,
      newData,
      DEFAULT_AUDIT_CONFIG
    );

    expect(result[0].status).toBe('removed');

  });

  it('should detect unchanged fields when enabled', () => {

    const oldData = {
      name: 'John'
    };

    const newData = {
      name: 'John'
    };

    const config = {
      ...DEFAULT_AUDIT_CONFIG,
      display: {
        ...DEFAULT_AUDIT_CONFIG.display,
        showUnchanged: true
      }
    };

    const result = service.compare(
      oldData,
      newData,
      config
    );

    expect(result[0].status).toBe('unchanged');

  });

  it('should compare nested objects', () => {

    const oldData = {
      address: {
        city: 'Pune'
      }
    };

    const newData = {
      address: {
        city: 'Mumbai'
      }
    };

    const result = service.compare(
      oldData,
      newData,
      DEFAULT_AUDIT_CONFIG
    );

    expect(result[0].field).toBe('address.city');

    expect(result[0].status).toBe('modified');

  });

  it('should detect null value changes', () => {

    const oldData = {
      name: null
    };

    const newData = {
      name: 'John'
    };

    const result = service.compare(
      oldData,
      newData,
      DEFAULT_AUDIT_CONFIG
    );

    expect(result[0].status).toBe('modified');

  });

  it('should compare dates', () => {

    const oldData = {
      joiningDate: new Date('2025-01-01')
    };

    const newData = {
      joiningDate: new Date('2025-01-01')
    };

    const config = {
      ...DEFAULT_AUDIT_CONFIG,
      display: {
        ...DEFAULT_AUDIT_CONFIG.display,
        showUnchanged: true
      }
    };

    const result = service.compare(
      oldData,
      newData,
      config
    );

    expect(result[0].status).toBe('unchanged');

  });

  it('should compare arrays by index', () => {

    const oldData = { roles: ['Admin', 'Viewer'] };
    const newData = { roles: ['Admin', 'Editor'] };

    const result = service.compare(
      oldData,
      newData,
      DEFAULT_AUDIT_CONFIG
    );

    expect(result.some(item => item.field === 'roles[1]' && item.status === 'modified')).toBe(true);

  });

  it('should compare arrays by identity', () => {

    const oldData = { users: [{ id: '1', name: 'John' }, { id: '2', name: 'Jane' }] };
    const newData = { users: [{ id: '2', name: 'Janet' }, { id: '3', name: 'Sam' }] };

    const config = {
      ...DEFAULT_AUDIT_CONFIG,
      comparison: {
        mode: 'deep' as const,
        arrays: {
          mode: 'identity' as const,
          identityField: 'id'
        }
      }
    };

    const result = service.compare(oldData, newData, config);

    expect(result.some(item => item.field === 'users.id:1' && item.status === 'removed')).toBe(true);
    expect(result.some(item => item.field === 'users.id:3' && item.status === 'added')).toBe(true);

  });

  it('should ignore case when configured', () => {

    const config = {
      ...DEFAULT_AUDIT_CONFIG,
      comparison: {
        mode: 'deep' as const,
        ignoreCase: true,
        ignoreFields: []
      },
      display: {
        ...DEFAULT_AUDIT_CONFIG.display,
        showUnchanged: true
      }
    };

    const result = service.compare(
      { name: 'John' },
      { name: 'JOHN' },
      config
    );

    expect(result[0].status).toBe('unchanged');

  });

  it('should ignore configured fields', () => {

    const config = {
      ...DEFAULT_AUDIT_CONFIG,
      comparison: {
        mode: 'deep' as const,
        ignoreFields: ['updatedAt']
      }
    };

    const result = service.compare(
      { name: 'John', updatedAt: '2025-01-01' },
      { name: 'John Smith', updatedAt: '2026-01-01' },
      config
    );

    expect(result.some(item => item.field === 'updatedAt')).toBe(false);

  });

});
