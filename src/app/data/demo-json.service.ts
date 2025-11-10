import { Injectable, signal } from '@angular/core';

export type JsonLayoutBlock = JsonAlertBlock | JsonDataGridBlock;

interface JsonBlockBase {
  name: string;
  title?: string;
}

export interface JsonAlertBlock extends JsonBlockBase {
  type: 'alert';
  config: JsonAlertConfig;
}

export interface JsonDataGridBlock extends JsonBlockBase {
  type: 'datagrid';
  dataSource?: string;
  config: JsonDataGridConfig;
}

export interface JsonLayout {
  layout: {
    type: 'stack';
    children: JsonLayoutBlock[];
  };
}

export interface JsonDataGridConfig {
  name: string;
  rowHeight: number;
  bufferRows: number;
  ariaLabel: string;
  scrollType: 'normal' | 'virtual';
  columns: Array<{
    field: string;
    header: string;
    type: 'text' | 'checkbox';
    width?: { min?: string; max?: string };
  }>;
  selectableRow: boolean;
  dragEnabled: boolean;
  inlineEdit: boolean;
  cssClasses?: string[];
}

export interface JsonAlertConfig {
  alertMessage: string;
  alertType: 'info' | 'success' | 'warning' | 'danger';
  timeout?: number;
  dismissible?: boolean;
  reservedSpace?: boolean;
}

export interface DemoUiDefinition {
  structure: JsonLayout;
  data: Record<string, unknown>;
}

@Injectable({
  providedIn: 'root',
})
export class DemoJsonService {
  private readonly uiDefinition = signal<DemoUiDefinition>({
    structure: {
      layout: {
        type: 'stack',
        children: [
          {
            type: 'alert',
            name: 'grid-alert',
            title: 'Heads up!',
            config: {
              alertMessage:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit. This alert comes from JSON.',
              alertType: 'warning',
              timeout: 3000,
              dismissible: false,
              reservedSpace: true,
            } satisfies JsonAlertConfig,
          },
          {
            type: 'datagrid',
            name: 'people-grid',
            title: 'People Overview',
            dataSource: 'peopleRows',
            config: {
              name: 'MyTable1',
              rowHeight: 30,
              bufferRows: 15,
              ariaLabel: 'Simple data grid demo',
              scrollType: 'normal',
              columns: [
                {
                  field: 'check',
                  header: '',
                  type: 'checkbox',
                  width: { min: '50px', max: '80px' },
                },
                {
                  field: 'name',
                  header: 'Name',
                  type: 'text',
                  width: { min: '120px', max: '160px' },
                },
                {
                  field: 'surname',
                  header: 'Surname',
                  type: 'text',
                  width: { min: '120px', max: '160px' },
                },
                {
                  field: 'age',
                  header: 'Age',
                  type: 'text',
                  width: { min: '80px', max: '100px' },
                },
                {
                  field: 'country',
                  header: 'Country',
                  type: 'text',
                  width: { min: '140px', max: '160px' },
                },
              ],
              selectableRow: true,
              dragEnabled: true,
              inlineEdit: true,
              cssClasses: ['axis-grid-will-have-truncate'],
            } satisfies JsonDataGridConfig,
          },
        ],
      },
    },
    data: {
      peopleRows: [
        {
          check: false,
          name: 'Lionel',
          surname: 'Nolasco',
          age: 34,
          country: 'Peru',
        },
        {
          check: true,
          name: 'Cristiano',
          surname: 'Costa',
          age: 41,
          country: 'Portugal',
        },
        {
          check: false,
          name: 'Sachiko',
          surname: 'Ito',
          age: 29,
          country: 'Japan',
        },
        {
          check: false,
          name: 'Mila',
          surname: 'Novak',
          age: 24,
          country: 'Croatia',
        },
      ],
    },
  });

  getUiDefinition() {
    return this.uiDefinition.asReadonly();
  }
}

