import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { JsonDataGridConfig } from '../../data/demo-json.service';

@Component({
  selector: 'app-json-data-grid',
  standalone: true,
  imports: [NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault],
  template: `
    <div class="grid-wrapper" [attr.aria-label]="config.ariaLabel">
      <table class="grid" role="grid">
        <thead>
          <tr>
            <th
              *ngFor="let column of config.columns"
              scope="col"
              [style.minWidth]="column.width?.min"
              [style.maxWidth]="column.width?.max"
            >
              {{ column.header }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let row of rows; trackBy: trackRow">
            <td *ngFor="let column of config.columns; trackBy: trackColumn">
              <ng-container [ngSwitch]="column.type">
                <input
                  *ngSwitchCase="'checkbox'"
                  type="checkbox"
                  [checked]="isChecked(row, column.field)"
                  disabled
                />
                <span *ngSwitchDefault>
                  {{ getCellValue(row, column.field) }}
                </span>
              </ng-container>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: `
    .grid-wrapper {
      overflow-x: auto;
      border: 1px solid #d1d5db;
      border-radius: 0.75rem;
    }

    .grid {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.95rem;
    }

    thead {
      background-color: #f9fafb;
    }

    th,
    td {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #e5e7eb;
      text-align: left;
      white-space: nowrap;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    input[type='checkbox'] {
      pointer-events: none;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JsonDataGridComponent {
  @Input({ required: true }) config!: JsonDataGridConfig;
  @Input({ required: true }) rows: Array<Record<string, unknown>> = [];

  trackRow(index: number) {
    return index;
  }

  trackColumn(_: number, column: JsonDataGridConfig['columns'][number]) {
    return column.field;
  }

  getCellValue(row: Record<string, unknown>, field: string) {
    return row?.[field] ?? '';
  }

  isChecked(row: Record<string, unknown>, field: string) {
    return Boolean(row?.[field]);
  }
}
