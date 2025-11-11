import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import {
  JsonLayout,
  JsonLayoutBlock,
  JsonAlertBlock,
  JsonDataGridBlock,
} from '../../data/demo-json.service';
import { JsonAlertComponent } from '../json-alert/json-alert.component';
import { JsonDataGridComponent } from '../json-data-grid/json-data-grid.component';

@Component({
  selector: 'app-json-ui-renderer',
  standalone: true,
  imports: [NgFor, NgIf, JsonAlertComponent, JsonDataGridComponent],
  template: `
    <section class="ui-renderer" *ngIf="structure as current">
      <ng-container *ngFor="let block of current.layout.children; trackBy: trackBlock">
        <ng-container *ngIf="toAlert(block) as alertBlock">
          <app-json-alert
            [config]="alertBlock.config"
            [title]="alertBlock.title ?? routeLabel"
          ></app-json-alert>
        </ng-container>

        <ng-container *ngIf="toDataGrid(block) as gridBlock">
          <app-json-data-grid
            [config]="gridBlock.config"
            [rows]="resolveRows(gridBlock)"
          ></app-json-data-grid>
        </ng-container>
      </ng-container>
    </section>
  `,
  styles: `
    .ui-renderer {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JsonUiRendererComponent {
  @Input({ required: true }) structure!: JsonLayout;
  @Input({ required: true }) data: Record<string, unknown> = {};
  @Input() routeLabel?: string;

  trackBlock(_: number, block: JsonLayoutBlock) {
    return block.name;
  }

  resolveRows(block: JsonDataGridBlock) {
    if (!block.dataSource) {
      return [];
    }

    const resolved = this.data[block.dataSource];
    if (Array.isArray(resolved)) {
      return resolved as Array<Record<string, unknown>>;
    }

    return [];
  }

  toAlert(block: JsonLayoutBlock): JsonAlertBlock | null {
    return block.type === 'alert' ? block : null;
  }

  toDataGrid(block: JsonLayoutBlock): JsonDataGridBlock | null {
    return block.type === 'datagrid' ? block : null;
  }
}
