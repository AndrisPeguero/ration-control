import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit {
  currentModule: string = 'REGISTRO';
  
  // Variables dinámicas
  userName: string = 'Operador';
  userRole: string = 'Operador';
  userBranch: string = 'Sucursal Norte - Comedor Central';
  userUsername: string = 'user1';

  // NUEVA VARIABLE: Controla de manera global la visibilidad según el rol
  isAdmin: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    // 1. Cargar el usuario que inició sesión realmente
    this.loadSessionUser();

    // 2. Detectar la ruta activa para el badge dinámico
    this.updateTitle(this.router.url);
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.updateTitle(event.url);
    });
  }

  loadSessionUser() {
    const loggedUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    
    if (loggedUser) {
      const user = JSON.parse(loggedUser);
      this.userName = user.name || user.username;
      this.userRole = user.role || 'Operador';
      this.userUsername = user.username;
      // Si tu login guarda la sucursal, la asignamos dinámicamente
      if (user.branch) this.userBranch = user.branch;

      // Evaluamos el rol: Si el texto dice "administrador" o "admin" (sin importar mayúsculas), es true
      this.isAdmin = (this.userRole.toLowerCase() === 'administrador' || this.userRole.toLowerCase() === 'admin');
    } else {
      // Valores por defecto si no encuentra la sesión (Respaldo)
      this.userName = 'Juan Pérez (Norte)';
      this.userRole = 'Operador';
      this.userUsername = 'user1';
      this.isAdmin = false; // Por defecto es Operador si no hay sesión activa
    }
  }

  updateTitle(url: string) {
    if (url.includes('history')) {
      this.currentModule = 'HISTORIAL';
    } else if (url.includes('register')) {
      this.currentModule = 'REGISTRO';
    } else if (url.includes('reports') || url.includes('analysis')) {
      this.currentModule = 'ANÁLISIS';
    } else if (url.includes('users')) {
      this.currentModule = 'USUARIOS';
    } else {
      this.currentModule = 'DASHBOARD';
    }
  }

  onLogout() {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}