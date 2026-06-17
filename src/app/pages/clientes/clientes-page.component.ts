import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ClientesService } from '../../services/clientes.service';
import { ClienteRequest, ClienteResponse } from '../../types/api.models';

@Component({
  selector: 'app-clientes-page',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './clientes-page.component.html',
  styleUrl: './clientes-page.component.scss'
})
export class ClientesPageComponent {
  id = 1;
  cadastro: ClienteRequest = {
    nome: '',
    cpf: '',
    telefone: ''
  };

  response: ClienteResponse | null = null;
  error = '';
  success = '';

  constructor(private readonly clientesService: ClientesService) {}

  cadastrar(): void {
    this.error = '';
    this.success = '';

    const payload: ClienteRequest = {
      nome: this.cadastro.nome.trim(),
      cpf: this.cadastro.cpf.trim(),
      telefone: this.cadastro.telefone?.trim() || undefined
    };

    if (!payload.nome || !payload.cpf) {
      this.error = 'Preencha nome e CPF para cadastrar.';
      return;
    }

    this.clientesService.cadastrar(payload).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Cliente ${data.nome} cadastrado com sucesso.`;
        this.id = data.id;
        this.cadastro = { nome: '', cpf: '', telefone: '' };
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao cadastrar cliente.';
      }
    });
  }

  buscarPorId(): void {
    this.error = '';
    this.success = '';
    this.response = null;

    this.clientesService.buscarPorId(this.id).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Cliente ${data.nome} encontrado.`;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao buscar cliente.';
      }
    });
  }
}

