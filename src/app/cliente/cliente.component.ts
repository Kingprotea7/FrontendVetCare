import { Component } from '@angular/core';
import { ClienteService } from '../services/cliente.service';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cliente',
  imports: [FormsModule,CommonModule],
  templateUrl: './cliente.component.html',
  styleUrl: './cliente.component.css'
})
export class ClienteComponent {

  clientes: any[] = [];

  nuevoCliente = {
    id_cliente: null,
    nombre: '',
    dni: '',
    telefono: '',
    correo: '',
    direccion: ''
  };

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.listarClientes();
  }

listarClientes(): void {
  this.clienteService.listarClientes().subscribe({
    next: (data) => {
      this.clientes = (Array.isArray(data) ? data : [data]).map((c: any) => ({
        id_cliente: c.id_cliente,
        nombre_cliente: c.nombre_cliente,
        dni_cliente: c.dni_cliente,
        telefono_cliente: c.telefono_cliente,
        correo_cliente: c.correo_cliente,
        direccion_cliente: c.direccion_cliente,
        activo: c.activo,  // <-- esto estaba faltando
        mascotas: Array.isArray(c.mascotas)
          ? c.mascotas
          : (typeof c.mascotas === 'string' && c.mascotas.length > 0
              ? c.mascotas.split(',').map((m: string) => m.trim())
              : [])
      }));
    },
    error: () => {
      Swal.fire('Error', 'No se pudo cargar la lista de clientes', 'error');
    }
  });
}


  registrarCliente(): void {
    this.clienteService.registrarCliente(this.nuevoCliente).subscribe({
      next: (mensaje) => {
        const esError = mensaje.includes('ya registrado') || mensaje.includes('obligatorio');

        Swal.fire({
          icon: esError ? 'error' : 'success',
          title: esError ? 'Error al registrar' : 'Cliente registrado',
          text: mensaje,
          timer: 1500,
          showConfirmButton: !esError
        });

        if (!esError) {
          this.listarClientes();
          this.nuevoCliente = {
            id_cliente: null,
            nombre: '',
            dni: '',
            telefono: '',
            correo: '',
            direccion: ''
          };
        }
      },
      error: () => {
        Swal.fire('Error', 'No se pudo registrar el cliente', 'error');
      }
    });
  }

  // ===========================================
  // 🔥 EDITAR CLIENTE CON MODAL SweetAlert
  // ===========================================
  editarCliente(cliente: any) {
    Swal.fire({
      title: 'Editar Cliente',
      html: `
      <input id="swal-nombre" class="swal2-input" placeholder="Nombre" value="${cliente.nombre_cliente}">
      <input id="swal-dni" class="swal2-input" placeholder="DNI" value="${cliente.dni_cliente}">
      <input id="swal-telefono" class="swal2-input" placeholder="Teléfono" value="${cliente.telefono_cliente}">
      <input id="swal-correo" class="swal2-input" placeholder="Correo" value="${cliente.correo_cliente}">
      <input id="swal-direccion" class="swal2-input" placeholder="Dirección" value="${cliente.direccion_cliente}">
      `,
      showCancelButton: true,
      confirmButtonText: 'Guardar',
      cancelButtonText: 'Cancelar',
      preConfirm: () => {
        const nombre = (document.getElementById('swal-nombre') as HTMLInputElement).value;
        const dni = (document.getElementById('swal-dni') as HTMLInputElement).value;
        const telefono = (document.getElementById('swal-telefono') as HTMLInputElement).value;
        const correo = (document.getElementById('swal-correo') as HTMLInputElement).value;
        const direccion = (document.getElementById('swal-direccion') as HTMLInputElement).value;

        if (!nombre || !dni) {
          Swal.showValidationMessage("Nombre y DNI son obligatorios");
          return false;
        }

        return { nombre, dni, telefono, correo, direccion };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        const datosActualizados = {
          id_cliente: cliente.id_cliente,
          nombre: result.value!.nombre,
          dni: result.value!.dni,
          telefono: result.value!.telefono,
          correo: result.value!.correo,
          direccion: result.value!.direccion
        };

        this.clienteService.actualizarCliente(datosActualizados).subscribe({
          next: () => {
            Swal.fire('Actualizado', 'El cliente fue actualizado correctamente', 'success');
            this.listarClientes();
          },
          error: () => {
            Swal.fire('Error', 'No se pudo actualizar el cliente', 'error');
          }
        });
      }
    });
  }

inhabilitarCliente(id: number, activo: boolean) {
  const accion = activo ? 'inhabilitar' : 'habilitar';
  Swal.fire({
    title: `¿${accion.charAt(0).toUpperCase() + accion.slice(1)} cliente?`,
    text: `El cliente será ${activo ? 'inhabilitado' : 'habilitado'} en el sistema.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: `Sí, ${accion}`,
    cancelButtonText: 'Cancelar'
  }).then((r) => {
    if (r.isConfirmed) {
      const request = activo
        ? this.clienteService.inhabilitar(id)
        : this.clienteService.habilitar(id);

      request.subscribe({
        next: (res) => {
          // Forzamos refresco de listado
          this.listarClientes();
          Swal.fire(
            activo ? 'Inhabilitado' : 'Habilitado',
            `El cliente fue ${activo ? 'inhabilitado' : 'habilitado'} correctamente`,
            'success'
          );
        },
        error: (err) => {
          // Solo mostramos error si realmente falla
          console.error(err);
          Swal.fire('Error', `No se pudo ${accion} el cliente`, 'error');
        }
      });
    }
  });
}

}
