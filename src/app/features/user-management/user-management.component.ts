import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

interface UserRecord {
  username: string;
  name: string;
  branch: string;
  role: 'Administrador' | 'Operador';
  password?: string;
}

const USERS_STORAGE_KEY = 'userManagementUsers';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {
  users: UserRecord[] = [];

  branches = [
    'Sucursal Norte - Comedor Central',
    'Sucursal Sur - Comedor Industrial',
    'Sucursal Poniente - Comedor Express'
  ];

  isModalOpen = false;
  isDeleteModalOpen = false;
  editMode = false;
  editingIndex: number | null = null;
  deleteIndex: number | null = null;

  userForm = new FormGroup({
    name: new FormControl('', Validators.required),
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
    branch: new FormControl(this.branches[0], Validators.required),
    role: new FormControl<'Administrador' | 'Operador'>('Operador', Validators.required)
  });

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    const stored = localStorage.getItem(USERS_STORAGE_KEY);
    if (stored) {
      try {
        this.users = JSON.parse(stored) as UserRecord[];
      } catch {
        this.users = this.getDefaultUsers();
      }
    } else {
      this.users = this.getDefaultUsers();
      this.syncStorage();
    }
  }

  getDefaultUsers(): UserRecord[] {
    return [
      { username: '@admin', name: 'Administrador General', branch: 'Sucursal Norte - Comedor Central', role: 'Administrador', password: 'admin123' },
      { username: '@user1', name: 'Juan Pérez (Norte)', branch: 'Sucursal Norte - Comedor Central', role: 'Operador', password: 'user123' },
      { username: '@user2', name: 'María Gómez (Sur)', branch: 'Sucursal Sur - Comedor Industrial', role: 'Operador', password: 'user123' },
      { username: '@user3', name: 'Carlos López (Poniente)', branch: 'Sucursal Poniente - Comedor Express', role: 'Operador', password: 'user123' }
    ];
  }

  syncStorage(): void {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(this.users));
  }

  openModal(): void {
    this.editMode = false;
    this.editingIndex = null;
    this.isModalOpen = true;
    this.userForm.reset({
      name: '',
      username: '',
      password: '',
      branch: this.branches[0],
      role: 'Operador'
    });
    this.userForm.get('password')?.setValidators(Validators.required);
    this.userForm.get('password')?.updateValueAndValidity();
  }

  openEditModal(index: number): void {
    const selected = this.users[index];
    if (!selected) return;

    this.editMode = true;
    this.editingIndex = index;
    this.isModalOpen = true;

    this.userForm.setValue({
      name: selected.name,
      username: selected.username,
      password: '',
      branch: selected.branch,
      role: selected.role
    });

    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.editingIndex = null;
    this.editMode = false;
  }

  saveUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const rawValue = this.userForm.value;
    const passwordValue = rawValue.password ? rawValue.password : undefined;

    if (this.editMode && this.editingIndex !== null) {
      const existing = this.users[this.editingIndex];
      this.users[this.editingIndex] = {
        ...existing,
        username: rawValue.username || existing.username,
        name: rawValue.name || existing.name,
        branch: rawValue.branch || existing.branch,
        role: rawValue.role || existing.role,
        password: passwordValue || existing.password
      };
    } else {
      const newUser: UserRecord = {
        username: rawValue.username || '',
        name: rawValue.name || '',
        branch: rawValue.branch || this.branches[0],
        role: rawValue.role || 'Operador',
        password: passwordValue || ''
      };
      this.users = [newUser, ...this.users];
    }

    this.syncStorage();
    this.closeModal();
  }

  promptDelete(index: number): void {
    this.deleteIndex = index;
    this.isDeleteModalOpen = true;
  }

  cancelDelete(): void {
    this.deleteIndex = null;
    this.isDeleteModalOpen = false;
  }

  confirmDelete(): void {
    if (this.deleteIndex === null) return;
    this.users.splice(this.deleteIndex, 1);
    this.users = [...this.users];
    this.syncStorage();
    this.cancelDelete();
  }

  get nameControl() {
    return this.userForm.get('name');
  }

  get usernameControl() {
    return this.userForm.get('username');
  }

  get passwordControl() {
    return this.userForm.get('password');
  }
}
