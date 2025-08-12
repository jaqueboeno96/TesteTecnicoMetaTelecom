import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  selector: 'app-formulario-cliente',
  template: `
<div class="container py-4">
  <div class="row justify-content-center">
    <div class="col-lg-8">
      <div class="card">
        <div class="card-header">
          <h5 class="mb-0">{{ id ? 'Editar' : 'Cadastrar' }} Cliente</h5>
        </div>
        <div class="card-body">
          <form (ngSubmit)="salvar()" class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Nome Completo</label>
              <input [(ngModel)]="cliente.nome" name="nome"
                     class="form-control" placeholder="João Silva" required>
            </div>

            <div class="col-md-6">
              <label class="form-label">Empresa</label>
              <input [(ngModel)]="cliente.empresa" name="empresa"
                     class="form-control" placeholder="ACME Inc.">
            </div>

            <div class="col-md-6">
              <label class="form-label">E-mail</label>
              <input [(ngModel)]="cliente.email" name="email" type="email"
                     class="form-control" placeholder="joao@empresa.com" required>
            </div>

            <div class="col-md-6">
              <label class="form-label">Telefone</label>
              <input [(ngModel)]="cliente.telefone" name="telefone"
                     class="form-control" placeholder="(11) 99999-9999">
            </div>

            <div class="col-12">
              <label class="form-label">Tipo de Serviço</label>
              <select [(ngModel)]="cliente.tipoServico" name="tipoServico"
                      class="form-select">
                <option value="" disabled selected>Selecione...</option>
                <option value="Consultoria">Consultoria</option>
                <option value="Desenvolvimento">Desenvolvimento</option>
                <option value="Suporte">Suporte Técnico</option>
                <option value="Treinamento">Treinamento</option>
              </select>
            </div>

            <div class="col-12 mt-4">
              <div class="d-flex justify-content-end gap-3">
                <a routerLink="/clientes" class="btn btn-outline-secondary px-4">
                  Cancelar
                </a>
                <button type="submit" class="btn btn-primary px-4">
                  {{ id ? 'Atualizar' : 'Cadastrar' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</div>
`,
  styles: ``
})
export class FormularioClienteComponent implements OnInit {
  id?: number;
  cliente: Cliente = { nome: '', empresa: '', email: '', telefone: '', tipoServico: '' };

  constructor(
    private service: ClienteService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.service.buscarPorId(this.id).subscribe({
        next: (data) => this.cliente = data,
        error: (err) => console.error('Erro ao carregar cliente', err)
      });
    }
  }

  salvar() {
    const operacao = this.id
      ? this.service.atualizar(this.id, this.cliente)
      : this.service.criar(this.cliente);

    operacao.subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => console.error('Erro ao salvar', err)
    });
  }

  cancelar() {
    if (confirm('Deseja realmente sair? As alterações serão perdidas.')) {
      this.router.navigate(['/']); 
    }
  }
}
