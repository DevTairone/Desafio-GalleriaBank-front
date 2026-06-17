import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { UsuariosService } from '../../services/usuarios.service';
import { UsuarioResponse } from '../../types/api.models';

@Component({
  selector: 'app-usuarios-page',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './usuarios-page.component.html',
  styleUrl: './usuarios-page.component.scss'
})
export class UsuariosPageComponent {
  id = 1;
  response: UsuarioResponse | null = null;
  error = '';

  constructor(private readonly usuariosService: UsuariosService) {}

  buscarPorId(): void {
    this.error = '';
    this.response = null;

    this.usuariosService.buscarPorId(this.id).subscribe({
      next: (data) => {
        this.response = data;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao buscar usuario.';
      }
    });
  }
}

