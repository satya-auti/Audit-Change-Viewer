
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

});
