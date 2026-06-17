import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ClienteRequest, ClienteResponse } from '../types/api.models';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  constructor(private readonly api: ApiService) {}

  cadastrar(payload: ClienteRequest): Observable<ClienteResponse> {
    return this.api.post<ClienteResponse>('/clientes', payload);
  }

  buscarPorId(id: number): Observable<ClienteResponse> {
    return this.api.get<ClienteResponse>(`/clientes/${id}`);
  }

  atualizar(id: number, payload: ClienteRequest): Observable<ClienteResponse> {
    return this.api.put<ClienteResponse>(`/clientes/${id}`, payload);
  }

  deletar(id: number): Observable<void> {
    return this.api.delete(`/clientes/${id}`);
  }
}

