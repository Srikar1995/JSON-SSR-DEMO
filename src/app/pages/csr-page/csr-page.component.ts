import { ChangeDetectionStrategy, Component, Signal, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { JsonUiRendererComponent } from '../../components/json-ui-renderer/json-ui-renderer.component';
import { DemoJsonService, DemoUiDefinition } from '../../data/demo-json.service';

@Component({
  selector: 'app-csr-page',
  standalone: true,
  imports: [NgIf, JsonUiRendererComponent],
  template: `
    <main class="page" *ngIf="definition() as ui">
      <header class="page__header">
        <!-- <h1>JSON-driven UI Demo</h1> -->
        <h1>Client-Side Rendered Route</h1>
      </header>

      <section class="page__content">
        <app-json-ui-renderer
          class="page__preview"
          [structure]="ui.structure"
          [data]="ui.data"
          routeLabel="CSR Route"
        />
      </section>
    </main>
  `,
  styles: [
    `
      .page {
        max-width: 960px;
        margin: 0 auto;
        padding: 2rem 1.5rem 4rem;
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      .page__header h1 {
        margin: 0 0 0.25rem 0;
        font-size: 2rem;
        font-weight: 600;
      }

      .page__header p {
        margin: 0;
        color: #4b5563;
      }

      .page__content {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 1.5rem;
        align-items: start;
      }

      .page__preview {
        display: contents;
      }

      @media (max-width: 640px) {
        .page {
          padding: 1.5rem 1rem 3rem;
        }

        .page__header h1 {
          font-size: 1.75rem;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CsrPageComponent {
  private readonly demoJsonService = inject(DemoJsonService);

  readonly definition: Signal<DemoUiDefinition> =
    this.demoJsonService.getUiDefinition();
}

