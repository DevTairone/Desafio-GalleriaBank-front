import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UsuarioRequest, UsuarioResponse } from '../types/api.models';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  constructor(private readonly api: ApiService) {}

  cadastrar(payload: UsuarioRequest): Observable<UsuarioResponse> {
    return this.api.post<UsuarioResponse>('/usuarios', payload);
  }

  buscarPorId(id: number): Observable<UsuarioResponse> {
    return this.api.get<UsuarioResponse>(`/usuarios/${id}`);
  }

  atualizar(id: number, payload: UsuarioRequest): Observable<UsuarioResponse> {
    return this.api.put<UsuarioResponse>(`/usuarios/${id}`, payload);
  }

  removerLogico(id: number): Observable<void> {
    return this.api.delete(`/usuarios/${id}`);
  }
}

