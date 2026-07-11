import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RationService, RationRecord } from '../../../shared/services/ration';

@Component({
  selector: 'app-ration-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ration-register.component.html',
  styleUrls: ['./ration-register.component.css']
})
export class RationRegisterComponent {
  inputRations: number | null = null; 

  constructor(
    private rationService: RationService,
    private router: Router
  ) {}

  onGuardarRegistro() {
    if (!this.inputRations || this.inputRations <= 0) {
      alert('Por favor, ingresa una cantidad válida.');
      return;
    }

    const hoy = new Date();
    const fechaFormateada = hoy.toISOString().split('T')[0];

    // 1. OBTENER EL USUARIO QUE INICIÓ SESIÓN ACTUALMENTE
    const loggedUserRaw = localStorage.getItem('currentUser');
    let nombreOperador = 'Juan Pérez (Norte)';
    let sucursalOperador = 'Sucursal Norte - Comedor Central';

    if (loggedUserRaw) {
      const user = JSON.parse(loggedUserRaw);
      nombreOperador = user.name || 'Usuario General';
      // Nota: Si el objeto del login guarda branch, la usamos, si no usa la de respaldo por defecto
      sucursalOperador = user.branch || 'Sucursal Norte - Comedor Central';
    }

    // 2. CONSTRUIR EL REGISTRO DINÁMICO
    const nuevoRegistro: RationRecord = {
      date: fechaFormateada,
      sucursal: sucursalOperador,
      operator: nombreOperador,
      rations: this.inputRations
    };

    // 3. ENVIAR AL SERVICIO Y REDIRIGIR (Tu flujo original intacto)
    this.rationService.addRecord(nuevoRegistro);
    alert('¡Registro agregado con éxito de manera provisional!');
    this.router.navigate(['/dashboard/history']);
  }
}