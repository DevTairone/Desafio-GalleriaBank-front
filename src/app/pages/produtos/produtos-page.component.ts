import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ProdutosService } from '../../services/produtos.service';
import { ProdutoResponse } from '../../types/api.models';

@Component({
  selector: 'app-produtos-page',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './produtos-page.component.html',
  styleUrl: './produtos-page.component.scss'
})
export class ProdutosPageComponent {
  id = 1;
  response: ProdutoResponse | null = null;
  error = '';

  constructor(private readonly produtosService: ProdutosService) {}

  buscarPorId(): void {
    this.error = '';
    this.response = null;

    this.produtosService.buscarPorId(this.id).subscribe({
      next: (data) => {
        this.response = data;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao buscar produto.';
      }
    });
  }
}

