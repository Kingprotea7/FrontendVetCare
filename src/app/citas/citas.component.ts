import { MascotaService } from './../services/mascota.service';
import Swal from 'sweetalert2';
import { CitaService } from './../services/cita.service';
import { Component, inject } from '@angular/core';
import { ClienteService } from '../services/cliente.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  sexo: string;
  idCliente: number;
}

@Component({
  selector: 'app-citas',
  imports: [FormsModule,CommonModule],
  templateUrl: './citas.component.html',
  styleUrl: './citas.component.css'
})

export class CitasComponent {

  clientes: any[] = [];
  mascotas: any[] = [];

  nuevaCita = {
    clienteId: null,
    mascotaId: null,
    asunto: '',
    fecha: '',
    hora: '',
    notas: ''
  };
MascotaService=inject(MascotaService)
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarClientes();
    this.cargarMascotas();
  }

  cargarClientes() {
    this.http.get<any[]>('http://localhost:8080/api/clientes/clientes').subscribe({
      next: (data: any[]) => this.clientes = data,
      error: (err: any) => console.error(err)
    });
  }

cargarMascotas() {
  this.MascotaService.listarMascotas2().subscribe((mascotas: any[]) => {
    this.mascotas = mascotas.map(m => ({
      ...m,
      clienteIdText: `(${m.idCliente})`
    }));
  });
}



  registrarCita() {
    console.log('Cita a registrar:', this.nuevaCita);
    // Aquí llamarías al backend para guardar la cita
  }



}


