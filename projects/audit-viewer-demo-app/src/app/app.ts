// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   imports: [RouterOutlet],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//   protected readonly title = signal('audit-viewer-demo-app');
// }



import { Component } from '@angular/core';

import {
  AuditViewerComponent,
  AuditConfig
} from 'ngx-audit-change-viewer';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    AuditViewerComponent
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // ------------------------------------
  // CUSTOMER DATA
  // ------------------------------------

  oldCustomer: Record<string, unknown> = {

    customerName: 'John Smith',

    email: 'john@gmail.com',

    phone: '9876543210',

    customerId: 'CUS1001',

    address: {
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India'
    },

    isActive: true,

    customerSince: '2020-01-15'

  };

  newCustomer: Record<string, unknown> = {

    customerName: 'John William',

    email: 'john.william@gmail.com',

    phone: '9123456780',

    customerId: 'CUS1001',

    address: {
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India'
    },

    isActive: true,

    customerType: 'Premium',

    // customerSince: '2020-01-15'

  };


  // ------------------------------------
  // CUSTOMER CONFIGURATION
  // ------------------------------------

  customerConfig: AuditConfig = {

    filtering: {
      enabled: true,
      showStatusFilters: true,
      searchPlaceholder: 'Search customer fields...'
    },

    export: {
      enabled: true,
      formats: ['csv', 'json'],
      fileName: 'customer-audit-changes'
    },

    masking: {

      enabled: true,

      useDefaultSensitiveFields: true,

      maskCharacter: '*',

      strategy: 'partial',

      visibleStartCharacters: 2,

      visibleEndCharacters: 4,

      additionalFields: [
        'customerId'
      ]

    },

    fields: {

      labels: {

        customerName: 'Customer Name',

        email: 'Email Address',

        phone: 'Mobile Number',

        customerId: 'Customer ID',

        'address.city': 'City',

        'address.state': 'State',

        'address.country': 'Country',

        isActive: 'Account Status',

        customerType: 'Customer Type',

        customerSince: 'Customer Since'

      }

    },

    display: {

      title: 'Customer Audit History',

      layout: 'side-by-side',

      showHeader: true,

      showStatus: true,

      showUnchanged: false

    },

    theme: {

      mode: 'light',

      colors: {

        primary: '#2563eb',

        modified: '#d97706',

        added: '#16a34a',

        removed: '#dc2626',

        previousValue: '#fff7ed',

        updatedValue: '#eff6ff',

        border: '#e2e8f0'

      }

    }

  };


  // ------------------------------------
  // EMPLOYEE DATA
  // ------------------------------------

  oldEmployee: Record<string, unknown> = {

    employeeName: 'David Johnson',

    employeeCode: 'EMP1001',

    email: 'david@gmail.com',

    salary: 50000,

    department: {
      name: 'Development',
      location: 'Pune'
    },

    designation: 'Software Developer',

    joiningDate: '2020-01-15',

  };

  newEmployee: Record<string, unknown> = {

    employeeName: 'David Johnson',

    employeeCode: 'EMP1001',

    email: 'david.johnson@gmail.com',

    salary: 65000,

    department: {
      name: 'Engineering',
      location: 'Mumbai'
    },

    designation: 'Senior Software Developer',

    employmentType: 'Full Time'

  };


  // ------------------------------------
  // EMPLOYEE CONFIGURATION
  // ------------------------------------

  employeeConfig: AuditConfig = {

    masking: {

      enabled: true,

      useDefaultSensitiveFields: true,

      maskCharacter: '*',

      strategy: 'full',

      additionalFields: [
        'salary',
        'employeeCode'
      ]

    },

    fields: {

      labels: {

        employeeName: 'Employee Name',

        employeeCode: 'Employee Code',

        email: 'Email Address',

        salary: 'Annual Salary',

        'department.name': 'Department',

        'department.location': 'Department Location',

        designation: 'Designation',

        employmentType: 'Employment Type'

      }

    },

    display: {

      title: 'Employee Audit History',

      layout: 'stacked',

      showHeader: true,

      showStatus: true,

      showUnchanged: false

    },

    theme: {

      mode: 'dark',

      colors: {

        primary: '#818cf8',

        modified: '#fbbf24',

        added: '#4ade80',

        removed: '#f87171',

        previousValue: '#374151',

        updatedValue: '#1e3a5f',

        background: '#111827',

        cardBackground: '#1f2937',

        headerBackground: '#374151',

        headerText: '#f9fafb',

        border: '#4b5563',

        text: '#f9fafb',

        mutedText: '#d1d5db'

      }

    }

  };

}
