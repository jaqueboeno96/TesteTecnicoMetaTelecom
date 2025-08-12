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
<div class="container py-4">
  <div class="d-flex justify-content-between align-items-center mb-4">
    <h2 class="mb-0">Gerenciamento de Clientes</h2>
    <a routerLink="/novo" class="btn btn-primary">
      <i class="fas fa-plus me-2"></i>Novo Cliente
    </a>
  </div>

  <div class="card">
    <div class="card-header">
      <h5 class="mb-0">Lista de Clientes</h5>
    </div>
    <div class="card-body">
      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Empresa</th>
              <th>Contato</th>
              <th class="text-end">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let cliente of clientes">
              <td>
                <div class="d-flex align-items-center">
                  <div class="avatar bg-primary text-white rounded-circle me-3">
                    {{ cliente.nome.charAt(0) }}
                  </div>
                  <div>
                    <h6 class="mb-0">{{ cliente.nome }}</h6>
                    <small class="text-muted">{{ cliente.tipoServico }}</small>
                  </div>
                </div>
              </td>
              <td>{{ cliente.empresa }}</td>
              <td>
                <div>{{ cliente.email }}</div>
                <small class="text-muted">{{ cliente.telefone }}</small>
              </td>
              <td class="text-end">
                <div class="action-buttons">
                  <a [routerLink]="['/editar', cliente.id]"
                    class="btn btn-sm btn-outline-primary action-btn"
                    title="Editar">
                    <i class="fas fa-edit"></i> Editar
                  </a>
                  <button (click)="excluir(cliente.id!)"
                          class="btn btn-sm btn-outline-danger action-btn"
                          title="Excluir">
                    <i class="fas fa-trash"></i> Excluir
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
`,
styles: [`
  .avatar {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
  }

  .action-buttons {
    display: flex !important;
    gap: 8px;
  }

  .action-btn {
    opacity: 1;
    visibility: visible;
    width: auto;
    padding: 0.25rem 0.5rem;
    font-size: 0.875rem;
    border-radius: 4px;
    transition: all 0.2s ease;

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  }
`]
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
