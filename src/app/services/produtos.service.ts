import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ProdutoRequest, ProdutoResponse } from '../types/api.models';

@Injectable({ providedIn: 'root' })
export class ProdutosService {
  constructor(private readonly api: ApiService) {}

  cadastrar(payload: ProdutoRequest): Observable<ProdutoResponse> {
    return this.api.post<ProdutoResponse>('/produtos', payload);
  }

  buscarPorId(id: number): Observable<ProdutoResponse> {
    return this.api.get<ProdutoResponse>(`/produtos/${id}`);
  }

  atualizar(id: number, payload: ProdutoRequest): Observable<ProdutoResponse> {
    return this.api.put<ProdutoResponse>(`/produtos/${id}`, payload);
  }

  deletar(id: number): Observable<void> {
    return this.api.delete(`/produtos/${id}`);
  }
}

