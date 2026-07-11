import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface RationRecord {
  id?: string;
  date: string;
  sucursal: string;
  operator: string;
  rations: number;
}

@Injectable({
  providedIn: 'root'
})
export class RationService {
  private storageKey = 'provisionalHistory';

  private defaultHistory: RationRecord[] = [
    { date: '2026-06-24', sucursal: 'Sucursal Norte - Comedor Central', operator: 'Juan Pérez (Norte)', rations: 150 },
    { date: '2026-06-23', sucursal: 'Sucursal Norte - Comedor Central', operator: 'Juan Pérez (Norte)', rations: 140 },
    { date: '2026-06-22', sucursal: 'Sucursal Norte - Comedor Central', operator: 'Juan Pérez (Norte)', rations: 128 },
    { date: '2026-06-21', sucursal: 'Sucursal Norte - Comedor Central', operator: 'Juan Pérez (Norte)', rations: 135 },
    { date: '2026-06-20', sucursal: 'Sucursal Norte - Comedor Central', operator: 'Juan Pérez (Norte)', rations: 120 }
  ];

  private historySubject = new BehaviorSubject<RationRecord[]>(this.loadInitialData());
  history$ = this.historySubject.asObservable();

  private loadInitialData(): RationRecord[] {
    const storedData = localStorage.getItem(this.storageKey);
    if (storedData) {
      return JSON.parse(storedData);
    } else {
      localStorage.setItem(this.storageKey, JSON.stringify(this.defaultHistory));
      return this.defaultHistory;
    }
  }

  getHistory(): RationRecord[] {
    return this.historySubject.value;
  }

  addRecord(record: RationRecord) {
    const currentHistory = this.getHistory();
    const updatedHistory = [record, ...currentHistory];
    this.historySubject.next(updatedHistory);
    localStorage.setItem(this.storageKey, JSON.stringify(updatedHistory));
  }

  updateRecord(updatedRecord: RationRecord) {
    const currentHistory = this.getHistory();
    const updatedHistory = currentHistory.map(item => {
      if (item.date === updatedRecord.date && item.sucursal === updatedRecord.sucursal) {
        return { ...item, rations: updatedRecord.rations };
      }
      return item;
    });
    this.historySubject.next(updatedHistory);
    localStorage.setItem(this.storageKey, JSON.stringify(updatedHistory));
  }

  // NUEVO MÉTODO DE ELIMINACIÓN ASOCIADO A LOCALSTORAGE
  deleteRecord(recordToDelete: RationRecord) {
    const currentHistory = this.getHistory();
    const updatedHistory = currentHistory.filter(item => 
      !(item.date === recordToDelete.date && item.sucursal === recordToDelete.sucursal)
    );
    this.historySubject.next(updatedHistory);
    localStorage.setItem(this.storageKey, JSON.stringify(updatedHistory));
  }
}