import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { RationService, RationRecord } from '../../shared/services/ration';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard-reports',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard-reports.html',
  styleUrls: ['./dashboard-reports.css']
})
export class DashboardReportsComponent implements OnInit, OnDestroy {

  filterForm = new FormGroup({
    fechaInicial: new FormControl(''),
    fechaFinal: new FormControl(''),
    sucursal: new FormControl('Todas las sucursales')
  });

  sucursalesList: string[] = [];
  private allRecords: RationRecord[] = [];
  private historySubscription!: Subscription;

  totalRations: number = 0;
  dailyAverage: number = 0;
  activeDaysCount: number = 0;
  mayorConsumidor: string = 'Ninguno';
  menorConsumidor: string = 'Ninguno';
  mayorConsumidorCant: number = 0;
  menorConsumidorCant: number = 0;

  sucursalesMetricas: Array<{
    nombre: string;
    total: number;
    porcentaje: number;
    promedio: number;
    diasActivos: number;
  }> = [];

  constructor(private rationService: RationService) {}

  ngOnInit(): void {
    this.historySubscription = this.rationService.history$.subscribe({
      next: (records: RationRecord[]) => {
        this.allRecords = records;
        const sucursalesSet = new Set(records.map(r => r.sucursal));
        this.sucursalesList = Array.from(sucursalesSet).sort();
        this.processMetrics();
      },
      error: (err) => console.error('Error en reportes:', err)
    });

    this.filterForm.valueChanges.subscribe(() => this.processMetrics());
  }

  ngOnDestroy(): void {
    if (this.historySubscription) this.historySubscription.unsubscribe();
  }

  processMetrics(): void {
    const { fechaInicial, fechaFinal, sucursal } = this.filterForm.value;
    let filtered = [...this.allRecords];

    if (fechaInicial) filtered = filtered.filter(r => r.date >= fechaInicial);
    if (fechaFinal) filtered = filtered.filter(r => r.date <= fechaFinal);
    if (sucursal && sucursal !== 'Todas las sucursales') {
      filtered = filtered.filter(r => r.sucursal === sucursal);
    }

    if (filtered.length === 0) {
      this.totalRations = 0;
      this.dailyAverage = 0;
      this.activeDaysCount = 0;
      this.mayorConsumidor = 'Ninguno';
      this.menorConsumidor = 'Ninguno';
      this.mayorConsumidorCant = 0;
      this.menorConsumidorCant = 0;
      this.sucursalesMetricas = [];
      return;
    }

    this.totalRations = filtered.reduce((sum, item) => sum + item.rations, 0);
    const uniqueDays = new Set(filtered.map(item => item.date));
    this.activeDaysCount = uniqueDays.size;
    this.dailyAverage = this.activeDaysCount > 0 ? Math.round(this.totalRations / this.activeDaysCount) : 0;

    const agrupado: { [key: string]: { total: number; dias: Set<string> } } = {};
    filtered.forEach(r => {
      if (!agrupado[r.sucursal]) agrupado[r.sucursal] = { total: 0, dias: new Set<string>() };
      agrupado[r.sucursal].total += r.rations;
      agrupado[r.sucursal].dias.add(r.date);
    });

    let maxCant = -1;
    let minCant = Infinity;
    let maxSuc = 'Ninguno';
    let minSuc = 'Ninguno';

    Object.keys(agrupado).forEach(suc => {
      const totalSuc = agrupado[suc].total;
      if (totalSuc > maxCant) {
        maxCant = totalSuc;
        maxSuc = suc;
      }
      if (totalSuc < minCant) {
        minCant = totalSuc;
        minSuc = suc;
      }
    });

    this.mayorConsumidor = maxSuc;
    this.menorConsumidor = minSuc;
    this.mayorConsumidorCant = maxCant;
    this.menorConsumidorCant = minCant === Infinity ? 0 : minCant;

    const maxValorGlobal = maxCant > 0 ? maxCant : 1;
    this.sucursalesMetricas = Object.keys(agrupado).map(suc => {
      const total = agrupado[suc].total;
      const diasActivos = agrupado[suc].dias.size;
      return {
        nombre: suc,
        total,
        porcentaje: Math.round((total / maxValorGlobal) * 100),
        promedio: diasActivos > 0 ? Math.round(total / diasActivos) : 0,
        diasActivos
      };
    }).sort((a, b) => b.total - a.total);
  }

  resetFilters(): void {
    this.filterForm.setValue({ fechaInicial: '', fechaFinal: '', sucursal: 'Todas las sucursales' });
  }
}
