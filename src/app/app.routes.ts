import { Routes } from '@angular/router';
import { SsrPageComponent } from './pages/ssr-page/ssr-page.component';
import { CsrPageComponent } from './pages/csr-page/csr-page.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'ssr', pathMatch: 'full' },
  { path: 'ssr', component: SsrPageComponent },
  { path: 'csr', component: CsrPageComponent },
  { path: '**', redirectTo: 'ssr' },
];

