import { ChangeDetectionStrategy, Component, Signal, inject } from '@angular/core';
import { NgIf, JsonPipe } from '@angular/common';
import { JsonUiRendererComponent } from './components/json-ui-renderer/json-ui-renderer.component';
import { DemoJsonService, DemoUiDefinition } from './data/demo-json.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, JsonPipe, JsonUiRendererComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly demoJsonService = inject(DemoJsonService);

  readonly definition: Signal<DemoUiDefinition> =
    this.demoJsonService.getUiDefinition();
}
