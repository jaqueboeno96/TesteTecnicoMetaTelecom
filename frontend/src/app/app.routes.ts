import { Routes } from '@angular/router';
import { ListaClientesComponent } from './components/cliente/lista-clientes.component';
import { FormularioClienteComponent } from './components/cliente/formulario-cliente.component';

export const routes: Routes = [
  {
    path: '',
    component: ListaClientesComponent,
    pathMatch: 'full'
  },
  { path: 'novo', component: FormularioClienteComponent },
  { path: 'editar/:id', component: FormularioClienteComponent },
  { path: '**', redirectTo: '' } 
];
