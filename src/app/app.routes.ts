import { Routes } from '@angular/router';
import { LoginComponent } from './componentes/login/login.component';
import { ListaEventosComponent } from './componentes/lista-eventos/lista-eventos.component';


export const routes: Routes = [
  { path: '', component: ListaEventosComponent },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: '' }
];
