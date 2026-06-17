import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ProdutosService } from '../../services/produtos.service';
import { ProdutoRequest, ProdutoResponse } from '../../types/api.models';

@Component({
  selector: 'app-produtos-page',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './produtos-page.component.html',
  styleUrl: './produtos-page.component.scss'
})
export class ProdutosPageComponent {
  id = 1;
  cadastro: ProdutoRequest = {
    descricao: '',
    valor: 0
  };

  response: ProdutoResponse | null = null;
  error = '';
  success = '';

  constructor(private readonly produtosService: ProdutosService) {}

  cadastrar(): void {
    this.error = '';
    this.success = '';

    const payload: ProdutoRequest = {
      descricao: this.cadastro.descricao.trim(),
      valor: Number(this.cadastro.valor)
    };

    if (!payload.descricao || Number.isNaN(payload.valor) || payload.valor <= 0) {
      this.error = 'Informe descricao e valor maior que zero para cadastrar.';
      return;
    }

    this.produtosService.cadastrar(payload).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Produto ${data.descricao} cadastrado com sucesso.`;
        this.id = data.id;
        this.cadastro = { descricao: '', valor: 0 };
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao cadastrar produto.';
      }
    });
  }

  buscarPorId(): void {
    this.error = '';
    this.success = '';
    this.response = null;

    this.produtosService.buscarPorId(this.id).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Produto ${data.descricao} encontrado.`;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao buscar produto.';
      }
    });
  }
}

