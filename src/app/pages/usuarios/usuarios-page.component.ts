import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { UsuariosService } from '../../services/usuarios.service';
import { UsuarioRequest, UsuarioResponse } from '../../types/api.models';

@Component({
  selector: 'app-usuarios-page',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './usuarios-page.component.html',
  styleUrl: './usuarios-page.component.scss'
})
export class UsuariosPageComponent {
  id = 1;
  cadastro: UsuarioRequest = {
    nome: '',
    login: '',
    senha: ''
  };

  response: UsuarioResponse | null = null;
  error = '';
  success = '';

  constructor(private readonly usuariosService: UsuariosService) {}

  cadastrar(): void {
    this.error = '';
    this.success = '';

    const payload: UsuarioRequest = {
      nome: this.cadastro.nome.trim(),
      login: this.cadastro.login.trim(),
      senha: this.cadastro.senha
    };

    if (!payload.nome || !payload.login || !payload.senha) {
      this.error = 'Preencha nome, login e senha para cadastrar.';
      return;
    }

    this.usuariosService.cadastrar(payload).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Usuario ${data.nome} cadastrado com sucesso.`;
        this.id = data.id;
        this.cadastro = { nome: '', login: '', senha: '' };
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao cadastrar usuario.';
      }
    });
  }

  buscarPorId(): void {
    this.error = '';
    this.success = '';
    this.response = null;

    this.usuariosService.buscarPorId(this.id).subscribe({
      next: (data) => {
        this.response = data;
        this.success = `Usuario ${data.nome} encontrado.`;
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Falha ao buscar usuario.';
      }
    });
  }
}

