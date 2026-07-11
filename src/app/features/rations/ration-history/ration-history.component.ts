import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RationService, RationRecord } from '../../../shared/services/ration';

@Component({
  selector: 'app-ration-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ration-history.component.html',
  styleUrls: ['./ration-history.component.css']
})
export class RationHistoryComponent implements OnInit {
  
  filterText: string = '';
  filterDate: string = '';
  filterSucursal: string = '';
  hasActiveFilters: boolean = false;

  allHistory: RationRecord[] = [];
  filteredHistory: RationRecord[] = [];

  // CONTROL DEL ROL ADMINISTRADOR
  isAdmin: boolean = false;

  // CONTROL DEL MODAL DE EDICIÓN
  isModalOpen: boolean = false;
  selectedItem: RationRecord | null = null;
  newRationsValue: number | null = null;

  // CONTROL DEL MODAL DE ELIMINACIÓN PERSONALIZADO
  isDeleteModalOpen: boolean = false;
  itemToDelete: RationRecord | null = null;

  constructor(
    private rationService: RationService, 
    private router: Router
  ) {}

  ngOnInit() {
    // 1. Evaluar permisos basados en el usuario de la sesión actual
    const loggedUserRaw = localStorage.getItem('currentUser');
    if (loggedUserRaw) {
      const user = JSON.parse(loggedUserRaw);
      // Convertimos el rol a minúsculas (.toLowerCase()) para evitar problemas con la "A" mayúscula
      const userRole = (user.role || '').toString().toLowerCase();
      
      this.isAdmin = userRole === 'admin' || userRole === 'administrador';
    }

    // 2. Suscribirse reactivamente al almacén de raciones
    this.rationService.history$.subscribe((data: RationRecord[]) => {
      this.allHistory = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.hasActiveFilters = !!(this.filterText || this.filterDate || this.filterSucursal);

    this.filteredHistory = this.allHistory.filter(item => {
      const matchesText = this.filterText ? 
        item.operator.toLowerCase().includes(this.filterText.toLowerCase()) ||
        item.sucursal.toLowerCase().includes(this.filterText.toLowerCase()) ||
        item.rations.toString().includes(this.filterText) : true;

      const matchesDate = this.filterDate ? item.date === this.filterDate : true;
      const matchesSucursal = this.filterSucursal ? item.sucursal === this.filterSucursal : true;

      return matchesText && matchesDate && matchesSucursal;
    });
  }

  clearFilters() {
    this.filterText = '';
    this.filterDate = '';
    this.filterSucursal = '';
    this.hasActiveFilters = false;
    this.filteredHistory = [...this.allHistory];
  }

  navigateToRegister() {
    this.router.navigate(['/dashboard/register']);
  }

  // --- MÉTODOS DEL MODAL DE EDICIÓN ---
  openEditModal(item: RationRecord) {
    this.selectedItem = item;
    this.newRationsValue = item.rations;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedItem = null;
    this.newRationsValue = null;
  }

  saveChanges() {
    if (this.selectedItem && this.newRationsValue !== null) {
      const updatedRecord: RationRecord = {
        ...this.selectedItem,
        rations: this.newRationsValue
      };
      this.rationService.updateRecord(updatedRecord);
      this.closeModal();
    }
  }

  // --- MÉTODOS DEL MODAL DE ELIMINACIÓN MODERNO (IGUAL A LA IMAGEN) ---
  openDeleteModal(item: RationRecord) {
    this.itemToDelete = item;
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal() {
    this.isDeleteModalOpen = false;
    this.itemToDelete = null;
  }

  confirmDelete() {
    if (this.itemToDelete) {
      this.rationService.deleteRecord(this.itemToDelete);
      this.closeDeleteModal();
    }
  }

  // --- ACCIONES EXTRAS ---
  exportExcel() {
    alert('Exportando datos a formato Excel...');
  }

  generatePdf() {
    alert('Generando documento PDF de raciones...');
  }
}