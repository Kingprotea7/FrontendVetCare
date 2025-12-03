import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import Swal from 'sweetalert2';
import { MascotaService } from '../services/mascota.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mascotas',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './mascotas.component.html',
  styleUrls: ['./mascotas.component.css']
})
export class MascotasComponent implements OnInit {

  mascota = {
    nombre: '',
    especie: '',
    raza: '',
    edad: null,
    sexo: '',
    idCliente: null
  };

mascotas: any[] = [];
 clientes: any[] = [];

  constructor(private mascotaService: MascotaService) {}

  ngOnInit(): void {
    this.listarMascotas();
     this.cargarClientes();
  }

  registrarMascota(form: NgForm): void {
    if (form.valid) {
      this.mascotaService.registrarMascota(this.mascota).subscribe({
        next: (mensaje: string) => {
          if (mensaje.includes('correctamente')) {
            Swal.fire({
              icon: 'success',
              title: 'Registro exitoso',
              text: mensaje,
              timer: 1500,
              showConfirmButton: false
            });
            form.resetForm();
            this.listarMascotas();

          } else {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: mensaje
            });
          }
        },
        error: (error) => {
          console.error('Error al registrar mascota:', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo registrar la mascota'
          });
        }
      });
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor, completa todos los campos obligatorios'
      });
    }
  }

  listarMascotas(): void {
    this.mascotaService.listarMascotas().subscribe({
      next: (data) => {
        this.mascotas = data;
      },
      error: (error) => {
        console.error('Error al obtener mascotas:', error);
      }
    });
  }



  editarMascota(m: any): void {

    const mascotaEditable = { ...m };


    Swal.fire({
      title: 'Editar Mascota 🐶',
      html:
        `<input id="swal-nombre" class="swal2-input" placeholder="Nombre" value="${mascotaEditable.nombre}">` +
        `<input id="swal-especie" class="swal2-input" placeholder="Especie" value="${mascotaEditable.especie}">` +
        `<input id="swal-raza" class="swal2-input" placeholder="Raza" value="${mascotaEditable.raza}">` +
        `<input id="swal-edad" type="number" class="swal2-input" placeholder="Edad" value="${mascotaEditable.edad}">` +
        `<select id="swal-sexo" class="swal2-select">
           <option value="Macho" ${mascotaEditable.sexo === 'Macho' ? 'selected' : ''}>Macho</option>
           <option value="Hembra" ${mascotaEditable.sexo === 'Hembra' ? 'selected' : ''}>Hembra</option>
         </select>` +
        `<input id="swal-idCliente" type="number" class="swal2-input" placeholder="ID Cliente" value="${mascotaEditable.idCliente}">`,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Actualizar',
      preConfirm: () => {
        return {
          nombre: (document.getElementById('swal-nombre') as HTMLInputElement).value,
          especie: (document.getElementById('swal-especie') as HTMLInputElement).value,
          raza: (document.getElementById('swal-raza') as HTMLInputElement).value,
          edad: parseInt((document.getElementById('swal-edad') as HTMLInputElement).value),
          sexo: (document.getElementById('swal-sexo') as HTMLSelectElement).value,
          idCliente: parseInt((document.getElementById('swal-idCliente') as HTMLInputElement).value)
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.mascotaService.editarMascota(m.id, result.value).subscribe({
          next: (mensaje: string) => {
            Swal.fire({
              icon: mensaje.includes('correctamente') ? 'success' : 'error',
              title: mensaje.includes('correctamente') ? 'Actualizado' : 'Error',
              text: mensaje
            });
            this.listarMascotas();
          },
          error: () => {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'No se pudo actualizar la mascota'
            });
          }
        });
      }
    });
  }

  eliminarMascota(id: number): void {
    Swal.fire({
      title: '¿Eliminar mascota? 🗑️',
      text: 'No podrás revertir esto',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.mascotaService.eliminarMascota(id).subscribe({
          next: (mensaje: string) => {
            Swal.fire({
              icon: mensaje.includes('correctamente') ? 'success' : 'error',
              title: mensaje.includes('correctamente') ? 'Eliminado' : 'Error',
              text: mensaje
            });
            this.listarMascotas();
          },
          error: () => {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'No se pudo eliminar la mascota'
            });
          }
        });
      }
    });
  }

  cargarClientes(): void {
    this.mascotaService.listarClientes().subscribe({
      next: (data) => this.clientes = data,
      error: (err) => console.error('Error cargando clientes:', err)
    });
  }
}
