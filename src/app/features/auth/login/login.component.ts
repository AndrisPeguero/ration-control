import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './login.component.html',
  styleUrl: './login.component.css' 
})
export class LoginComponent {
  usernameInput: string = '';
  passwordInput: string = '';
  selectedRole: string = ''; 
  showPassword: boolean = false; 

  constructor(private router: Router) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    if (this.usernameInput === 'admin' && this.passwordInput === 'admin123') {
      alert('¡Bienvenido Administrador!');
      
      // 1. GUARDAMOS LOS DATOS DEL ADMINISTRADOR EN EL LOCALSTORAGE
      const adminSession = {
        name: 'Administrador General',
        role: 'Administrador',
        username: 'admin'
      };
      localStorage.setItem('currentUser', JSON.stringify(adminSession));
      
      // Redirigimos
      this.router.navigate(['/dashboard/history']); 

    } else if (this.usernameInput === 'user1' && this.passwordInput === 'user123') {
      alert('¡Bienvenido Operador!');
      
      // 2. GUARDAMOS LOS DATOS DEL OPERADOR EN EL LOCALSTORAGE
      const operatorSession = {
        name: 'Juan Pérez (Norte)',
        role: 'Operador',
        username: 'user1'
      };
      localStorage.setItem('currentUser', JSON.stringify(operatorSession));
      
      // Redirigimos
      this.router.navigate(['/dashboard/register']); 

    } else {
      alert('Credenciales incorrectas. Selecciona un acceso rápido abajo.');
    }
  }

  onQuickLogin(role: string) {
    this.selectedRole = role; 
    if (role === 'admin') {
      this.usernameInput = 'admin';
      this.passwordInput = 'admin123';
    } else if (role === 'user1') {
      this.usernameInput = 'user1';
      this.passwordInput = 'user123';
    }
  }
}