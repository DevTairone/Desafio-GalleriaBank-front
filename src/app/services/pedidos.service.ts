import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { PedidoRequest, PedidoResponse } from '../types/api.models';

@Injectable({ providedIn: 'root' })
export class PedidosService {
  constructor(private readonly api: ApiService) {}

  criar(payload: PedidoRequest): Observable<PedidoResponse> {
    return this.api.post<PedidoResponse>('/pedidos', payload);
  }

  buscarPorId(id: number): Observable<PedidoResponse> {
    return this.api.get<PedidoResponse>(`/pedidos/${id}`);
  }
}

