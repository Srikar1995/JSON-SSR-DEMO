import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import { JsonAlertConfig } from '../../data/demo-json.service';

@Component({
  selector: 'app-json-alert',
  standalone: true,
  imports: [NgIf],
  template: `
    <section
      class="alert"
      [class.alert-info]="config.alertType === 'info'"
      [class.alert-success]="config.alertType === 'success'"
      [class.alert-warning]="config.alertType === 'warning'"
      [class.alert-danger]="config.alertType === 'danger'"
    >
      <header class="alert__title" *ngIf="title">
        {{ title }}
      </header>

      <p class="alert__message">
        {{ config.alertMessage }}
      </p>
    </section>
  `,
  styles: `
    .alert {
      padding: 1rem 1.25rem;
      border-radius: 0.5rem;
      margin-bottom: 1.5rem;
      background-color: #f3f4f6;
      color: #111827;
      border: 1px solid transparent;
    }

    .alert__title {
      font-size: 1rem;
      font-weight: 600;
      margin: 0 0 0.25rem 0;
    }

    .alert__message {
      margin: 0;
      line-height: 1.4;
    }

    .alert-info {
      background-color: #eff6ff;
      border-color: #bfdbfe;
      color: #1d4ed8;
    }

    .alert-success {
      background-color: #ecfdf5;
      border-color: #a7f3d0;
      color: #047857;
    }

    .alert-warning {
      background-color: #fef3c7;
      border-color: #fcd34d;
      color: #92400e;
    }

    .alert-danger {
      background-color: #fee2e2;
      border-color: #fca5a5;
      color: #b91c1c;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JsonAlertComponent {
  @Input({ required: true }) config!: JsonAlertConfig;
  @Input() title?: string;
}
