// import { Component } from '@angular/core';

// @Component({
//   imports: [],
//   selector: 'lib-audit-viewer',
//   styleUrl: './audit-viewer.css',
//   templateUrl: './audit-viewer.html',
// })
// export class AuditViewer {}



import {
  Component,
  computed,
  inject,
  input
} from '@angular/core';

import { NgStyle } from '@angular/common';

import {
  AuditConfig
} from '../../models/audit-config.model';

import {
  AuditChange
} from '../../models/audit-change.model';

import {
  ComparisonService
} from '../../services/comparison.service';

import {
  ConfigurationService
} from '../../services/configuration.service';

import {
  FormattingService
} from '../../services/formatting.service';

@Component({

  selector: 'acv-audit-viewer',

  standalone: true,

  templateUrl: './audit-viewer.html',

  styleUrl: './audit-viewer.scss',

  imports: [NgStyle],

})
export class AuditViewerComponent {

  private comparisonService =
    inject(ComparisonService);

  private configurationService =
    inject(ConfigurationService);

  private formattingService =
    inject(FormattingService);

  previousData = input<
    Record<string, unknown> | null
  >({});

  currentData = input<
    Record<string, unknown> | null
  >({});

  config = input<AuditConfig>({});

  resolvedConfig = computed(() =>
    this.configurationService.resolve(
      this.config()
    )
  );

  changes = computed<AuditChange[]>(() => {

    return this.comparisonService.compare(
      this.previousData(),
      this.currentData(),
      this.resolvedConfig()
    );

  });

  modifiedCount = computed(() =>
    this.changes().filter(
      item => item.status === 'modified'
    ).length
  );

  addedCount = computed(() =>
    this.changes().filter(
      item => item.status === 'added'
    ).length
  );

  removedCount = computed(() =>
    this.changes().filter(
      item => item.status === 'removed'
    ).length
  );

  displayValue(
    value: unknown,
    field: string
  ): string {

    return this.formattingService.format(
      value,
      field,
      this.resolvedConfig()
    );
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      added: 'Added',
      removed: 'Removed',
      modified: 'Modified',
      unchanged: 'Unchanged'
    };

    return labels[status] ?? status;
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  getThemeStyles(): Record<string, string> {

    const config = this.resolvedConfig();

    const colors = config.theme?.colors;

    return {
      '--acv-primary': colors?.primary ?? '#2563eb',
      '--acv-modified': colors?.modified ?? '#f59e0b',
      '--acv-added': colors?.added ?? '#16a34a',
      '--acv-removed': colors?.removed ?? '#dc2626',
      '--acv-unchanged': colors?.unchanged ?? '#64748b',

      '--acv-previous': colors?.previousValue ?? '#fff7ed',
      '--acv-updated': colors?.updatedValue ?? '#eff6ff',

      '--acv-header-bg': colors?.headerBackground ?? '#f1f5f9',
      '--acv-header-text': colors?.headerText ?? '#1e293b',

      '--acv-border': colors?.border ?? '#e2e8f0',
      '--acv-text': colors?.text ?? '#334155',
      '--acv-muted': colors?.mutedText ?? '#64748b',

      '--acv-background': colors?.background ?? '#ffffff',
      '--acv-card-background': colors?.cardBackground ?? '#ffffff',

      '--acv-radius': config.theme?.borderRadius ?? '8px',
      '--acv-font-size': config.theme?.fontSize ?? '14px',
      '--acv-font-family': config.theme?.fontFamily ?? 'inherit',
      '--acv-row-spacing': config.theme?.rowSpacing ?? '12px'
    };
  }

}
