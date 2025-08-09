import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-formulario-cliente',
  template: `
    <div class="container mt-4">
      <h2>{{ id ? 'Editar' : 'Novo' }} Cliente</h2>
      <form (ngSubmit)="salvar()">
        <div class="mb-3">
          <label class="form-label">Nome</label>
          <input [(ngModel)]="cliente.nome" name="nome" class="form-control" required>
        </div>
        <div class="mb-3">
          <label class="form-label">Empresa</label>
          <input [(ngModel)]="cliente.empresa" name="empresa" class="form-control">
        </div>
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input [(ngModel)]="cliente.email" name="email" type="email" class="form-control" required>
        </div>
        <div class="mb-3">
          <label class="form-label">Telefone</label>
          <input [(ngModel)]="cliente.telefone" name="telefone" class="form-control">
        </div>
        <div class="mb-3">
          <label class="form-label">Tipo de Serviço</label>
          <input [(ngModel)]="cliente.tipoServico" name="tipoServico" class="form-control">
        </div>
        <button type="submit" class="btn btn-primary">Salvar</button>
        <a routerLink="/" class="btn btn-secondary ms-2">Cancelar</a>
      </form>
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
}
