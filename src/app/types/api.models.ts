export interface UsuarioRequest {
  nome: string;
  login: string;
  senha: string;
}

export interface UsuarioResponse {
  id: number;
  nome: string;
  login: string;
}

export interface ClienteRequest {
  nome: string;
  cpf: string;
  telefone?: string;
}

export interface ClienteResponse {
  id: number;
  nome: string;
  cpf: string;
  telefone?: string;
}

export interface ProdutoRequest {
  descricao: string;
  valor: number;
}

export interface ProdutoResponse {
  id: number;
  descricao: string;
  valor: number;
}

export interface PedidoRequest {
  descricao?: string;
  clienteId: number;
  produtosIds: number[];
}

export interface PedidoResponse {
  numero: string;
  dataEmissao: string;
  descricao?: string;
  clienteId: number;
  clienteNome: string;
  produtos: ProdutoResponse[];
  total: number;
}

