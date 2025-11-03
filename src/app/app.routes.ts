import { Routes } from '@angular/router';
import { LoginComponent } from './componentes/login/login.component';
import { ListaEventosComponent } from './componentes/lista-eventos/lista-eventos.component';
import { CrearEventoComponent } from './componentes/crear-evento/crear-evento.component';

export const routes: Routes = [
  { path: '', component: ListaEventosComponent },
  { path: 'crear-evento', component: CrearEventoComponent },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: '' },
];
