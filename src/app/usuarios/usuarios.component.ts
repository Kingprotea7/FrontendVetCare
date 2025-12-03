import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-usuarios',
  imports: [],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent implements OnInit{
usuarios: any[] = [];

  constructor() {}
usuarioS=inject(UsuarioService)
ngOnInit(): void {
  this.usuarioS.listarUsuarios().subscribe({
    next: data => {
      console.log("Usuarios recibidos:", data);
      this.usuarios = data;
    },
    error: err => {
      console.error("Error cargando usuarios:", err);
    }
  });
}

listarUsuarios(){
  this.usuarioS.listarUsuarios().subscribe({
    next: data => {
      console.log("Usuarios recibidos:", data);
      this.usuarios = data;
    },
    error: err => {
      console.error("Error cargando usuarios:", err);
    }
  });
}
 editarUsuario(u: any) {
    Swal.fire({
      title: 'Editar Usuario',
      html:
        `<input id="swal-nombre" class="swal2-input" placeholder="Nombre" value="${u.nombre}">` +
        `<input id="swal-dni" class="swal2-input" placeholder="DNI" value="${u.dni}">` +
        `<input id="swal-telefono" class="swal2-input" placeholder="Teléfono" value="${u.telefono}">` +
        `<input id="swal-correo" class="swal2-input" placeholder="Correo" value="${u.correo}">` +
        `<input id="swal-usuario" class="swal2-input" placeholder="Usuario" value="${u.usuario}">`+
         `<input id="swal-usuario" class="swal2-input" placeholder="Usuario" value="${u.ciudad}">`,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Actualizar',
      preConfirm: () => {
        return {
          nombre: (document.getElementById('swal-nombre') as HTMLInputElement).value,
          dni: (document.getElementById('swal-dni') as HTMLInputElement).value,
          telefono: (document.getElementById('swal-telefono') as HTMLInputElement).value,
          correo: (document.getElementById('swal-correo') as HTMLInputElement).value,
          usuario: (document.getElementById('swal-usuario') as HTMLInputElement).value,
          ciudad: (document.getElementById('swal-ciudad') as HTMLInputElement).value
        };
      }
    }).then(result => {
      if (result.isConfirmed) {
        this.usuarioS.editarUsuario(u.id, result.value).subscribe({
          next: mensaje => {
            Swal.fire('Actualizado', mensaje, 'success');
            this.listarUsuarios();
          },
          error: err => {
            Swal.fire('Error', 'No se pudo actualizar el usuario', 'error');
            console.error(err);
          }
        });
      }
    });
  }

  eliminarUsuario(id: number) {
    Swal.fire({
      title: '¿Eliminar usuario?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar'
    }).then(result => {
      if (result.isConfirmed) {
        this.usuarioS.eliminarUsuario(id).subscribe({
          next: mensaje => {
            Swal.fire('Eliminado', mensaje, 'success');
            this.listarUsuarios();
          },
          error: err => Swal.fire('Error', 'No se pudo eliminar', 'error')
        });
      }
    });
  }

}
