import { Routes } from '@angular/router';
import { UsuarioListComponent } from './usuarios/usuario-list/usuario-list.component';
import { UsuarioFormComponent } from './usuarios/usuario-form/usuario-form.component';
import { MetricasComponent } from './metricas/metricas/metricas.component';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'usuarios', pathMatch: 'full' },
      { path: 'usuarios', component: UsuarioListComponent },
      { path: 'usuarios/novo', component: UsuarioFormComponent },
      { path: 'metricas', component: MetricasComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
