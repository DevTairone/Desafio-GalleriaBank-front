import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PedidosService } from '../../services/pedidos.service';
import { PedidoRequest, PedidoResponse } from '../../types/api.models';

@Component({
  selector: 'app-pedidos-page',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './pedidos-page.component.html',
  styleUrl: './pedidos-page.component.scss'
})
export class PedidosPageComponent {
  id = 1;
  cadastro: { descricao: string; clienteId: number | null; produtosIdsTexto: string } = {
    descricao: '',
    clienteId: null,
    produtosIdsTexto: ''
  };

  response: PedidoResponse | null = null;
  error = '';
  success = '';

  constructor(private readonly pedidosService: PedidosService) {}

  criarPedido(): void {
    this.error = '';
    this.success = '';

    const clienteId = Number(this.cadastro.clienteId);
    const produtosIds = this.cadastro.produtosIdsTexto
      .split(',')
      .map((item) => Number(item.trim()))
      .filter((item) => Number.isInteger(item) && item > 0);

    const payload: PedidoRequest = {
      descricao: this.cadastro.descricao.trim() || undefined,
      clienteId,
      produtosIds
    };

    if (!Number.isInteger(payload.clienteId) || payload.clienteId <= 0) {
      this.error = 'Informe um cliente valido para registrar o pedido.';
      return;
    }

    if (payload.produtosIds.length === 0) {
      this.error = 'Informe pelo menos um ID de produto (ex: 1,2,3).';
      return;
    }

    this.pedidosService.criar(payload).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Pedido ${data.numero} registrado com sucesso.`;
        this.cadastro = { descricao: '', clienteId: null, produtosIdsTexto: '' };
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao registrar pedido.';
      }
    });
  }

  buscarPorId(): void {
    this.error = '';
    this.success = '';
    this.response = null;

    this.pedidosService.buscarPorId(this.id).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Pedido ${data.numero} encontrado.`;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao buscar pedido.';
      }
    });
  }
}

