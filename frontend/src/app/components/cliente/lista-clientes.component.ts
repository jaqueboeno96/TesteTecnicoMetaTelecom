import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-lista-clientes',
  template: `
    <div class="container mt-4">
      <h2>Clientes</h2>
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Empresa</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Tipo Serviço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let cliente of clientes">
            <td>{{ cliente.nome }}</td>
            <td>{{ cliente.empresa }}</td>
            <td>{{ cliente.email }}</td>
            <td>{{ cliente.telefone }}</td>
            <td>{{ cliente.tipoServico }}</td>
            <td>
              <a [routerLink]="['/editar', cliente.id]" class="btn btn-sm btn-primary">Editar</a>
              <button (click)="excluir(cliente.id!)" class="btn btn-sm btn-danger ms-2">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>
      <a routerLink="/novo" class="btn btn-success">Novo Cliente</a>
    </div>
  `,
  styles: ``
})
export class ListaClientesComponent {
  clientes: Cliente[] = [];

  constructor(private service: ClienteService) {}

  ngOnInit() {
    this.carregarClientes();
  }

  carregarClientes() {
    this.service.listar().subscribe({
      next: (data) => this.clientes = data,
      error: (err) => console.error('Erro ao carregar clientes', err)
    });
  }

  excluir(id: number) {
    if (confirm('Tem certeza que deseja excluir?')) {
      this.service.excluir(id).subscribe({
        next: () => this.carregarClientes(),
        error: (err) => console.error('Erro ao excluir', err)
      });
    }
  }
}
