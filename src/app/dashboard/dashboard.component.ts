import { Component } from '@angular/core';
import { MascotasComponent } from '../mascotas/mascotas.component';
import { ClienteComponent } from '../cliente/cliente.component';
import { UsuariosComponent } from '../usuarios/usuarios.component';
import { CitasComponent } from '../citas/citas.component';

@Component({
  selector: 'app-dashboard',
  imports: [MascotasComponent,ClienteComponent,UsuariosComponent,CitasComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
selectedTab: string = 'usuarios';

  tabs = [
     { id: 'usuarios', label: 'Usuarios', icon: '👤' },
    { id: 'mascotas', label: 'Mascotas', icon: '🐶' },
     { id: 'clientes', label: 'Clientes', icon: '👤' },

    { id: 'citas', label: 'Citas', icon: '📅' },
    { id: 'noticias', label: 'Noticias', icon: '📰' }
  ];

  selectTab(tabId: string) {
    this.selectedTab = tabId;
  }
}
