import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { LoginPageComponent } from './pages/login/login-page.component';
import { UsuariosPageComponent } from './pages/usuarios/usuarios-page.component';
import { ClientesPageComponent } from './pages/clientes/clientes-page.component';
import { ProdutosPageComponent } from './pages/produtos/produtos-page.component';
import { PedidosPageComponent } from './pages/pedidos/pedidos-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginPageComponent },
  { path: 'usuarios', canActivate: [authGuard], component: UsuariosPageComponent },
  { path: 'clientes', canActivate: [authGuard], component: ClientesPageComponent },
  { path: 'produtos', canActivate: [authGuard], component: ProdutosPageComponent },
  { path: 'pedidos', canActivate: [authGuard], component: PedidosPageComponent },
  { path: '**', redirectTo: 'login' }
];
