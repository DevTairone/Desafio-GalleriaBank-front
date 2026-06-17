import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ClientesService } from '../../services/clientes.service';
import { ClienteResponse } from '../../types/api.models';

@Component({
  selector: 'app-clientes-page',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './clientes-page.component.html',
  styleUrl: './clientes-page.component.scss'
})
export class ClientesPageComponent {
  id = 1;
  response: ClienteResponse | null = null;
  error = '';

  constructor(private readonly clientesService: ClientesService) {}

  buscarPorId(): void {
    this.error = '';
    this.response = null;

    this.clientesService.buscarPorId(this.id).subscribe({
      next: (data) => {
        this.response = data;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao buscar cliente.';
      }
    });
  }
}

