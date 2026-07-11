import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, registerables } from 'chart.js';
// IMPORTACIÓN CORREGIDA: Apunta exactamente a la ubicación de tu servicio central
import { RationService, RationRecord } from '../../shared/services/ration'; 
import { Subscription } from 'rxjs';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard-general',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard-general.component.html',
  styleUrls: ['./dashboard-general.component.css']
})
export class DashboardGeneralComponent implements OnInit, OnDestroy {

  // Variables dinámicas que se imprimen en las tarjetas del HTML
  totalRations: number = 0;
  dailyAverage: number = 0;
  totalDays: number = 0;
  recentRecords: RationRecord[] = [];

  private historySubscription!: Subscription;

  /* ==========================================
     ESTRUCTURAS DE LOS GRÁFICOS (Ejes dinámicos)
     ========================================== */
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: []
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true, position: 'bottom' } },
    scales: { 
      y: { grid: { color: '#f1f5f9' } }, 
      x: { grid: { display: false } } 
    }
  };

  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: []
  };

  public barChartOptions: ChartOptions<'bar'> = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { 
      x: { grid: { display: false } }, 
      y: { grid: { display: false } } 
    }
  };

  constructor(
    private router: Router, 
    private rationService: RationService // Inyección corregida sin tokens nulos
  ) {}

  ngOnInit(): void {
    // Nos suscribimos al flujo reactivo local que lee tu localStorage
    this.historySubscription = this.rationService.history$.subscribe({
      next: (records: RationRecord[]) => {
        this.calculateDashboardMetrics(records);
      },
      error: (err) => console.error('Error cargando el historial:', err)
    });
  }

  ngOnDestroy(): void {
    if (this.historySubscription) {
      this.historySubscription.unsubscribe();
    }
  }

  // FUNCIÓN MAESTRA: Procesa las matemáticas y redibuja las dos gráficas automáticamente
  calculateDashboardMetrics(records: RationRecord[]): void {
    if (!records || records.length === 0) return;

    // 1. Tomamos solo los últimos 5 registros ingresados para la tabla corta del panel
    this.recentRecords = records.slice(0, 5);

    // 2. Suma total acumulada de raciones
    this.totalRations = records.reduce((sum, item) => sum + item.rations, 0);

    // 3. Días con registros en el sistema (Fechas únicas)
    const uniqueDays = new Set(records.map(item => item.date));
    this.totalDays = uniqueDays.size;

    // 4. Promedio diario redondeado
    this.dailyAverage = this.totalDays > 0 ? Math.round(this.totalRations / this.totalDays) : 0;

    // 5. GRÁFICO DE BARRAS: Agrupación total acumulada por Sucursal
    const sucursalesMap: { [key: string]: number } = {};
    records.forEach(r => {
      const nombreCorto = r.sucursal.split(' - ')[0];
      sucursalesMap[nombreCorto] = (sucursalesMap[nombreCorto] || 0) + r.rations;
    });

    this.barChartData = {
      labels: Object.keys(sucursalesMap),
      datasets: [{
        data: Object.values(sucursalesMap),
        label: 'Raciones',
        backgroundColor: ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'],
        borderRadius: 6,
        barThickness: 16
      }]
    };

    // 6. GRÁFICO DE LÍNEAS: Tendencia diaria ordenada cronológicamente
    const fechasOrdenadas = Array.from(uniqueDays).sort();
    const sucursalesUnicas = Array.from(new Set(records.map(r => r.sucursal.split(' - ')[0])));
    
    const datasetsLineas = sucursalesUnicas.map((sucursal, index) => {
      const colores = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];
      const dataPorFecha = fechasOrdenadas.map(fecha => {
        return records
          .filter(r => r.date === fecha && r.sucursal.startsWith(sucursal))
          .reduce((sum, r) => sum + r.rations, 0);
      });

      return {
        data: dataPorFecha,
        label: sucursal,
        borderColor: colores[index] || '#64748b',
        backgroundColor: index === 0 ? 'rgba(16, 185, 129, 0.05)' : 'transparent',
        pointBackgroundColor: colores[index] || '#64748b',
        tension: 0.3
      };
    });

    // Cambia visualmente el eje X de "2026-06-24" a formato corto "24/06"
    const labelsEjeX = fechasOrdenadas.map(f => {
      const partes = f.split('-');
      return partes.length === 3 ? `${partes[2]}/${partes[1]}` : f;
    });

    this.lineChartData = {
      labels: labelsEjeX,
      datasets: datasetsLineas
    };
  }

  // Método manual del botón 🔄 Actualizar
  refreshMetrics(): void {
    this.calculateDashboardMetrics(this.rationService.getHistory());
  }

  navigateToRegister(): void {
    this.router.navigate(['/dashboard/register']);
  }

  navigateToHistory(): void {
    this.router.navigate(['/dashboard/history']);
  }
}