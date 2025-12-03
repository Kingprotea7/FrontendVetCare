import { Component } from '@angular/core';
import { LoginService } from '../services/login.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  nombre = '';
  dni = '';
  telefono = '';
  correo = '';
  usuario = '';
  clave = '';
  ciudad='';
  confirmarClave = '';
  errorMessage = '';

  constructor(private authService: LoginService, private router: Router) {}
onSubmit(form: NgForm) {
  if (form.valid) {
    if (this.clave !== this.confirmarClave) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Las contraseñas no coinciden'
      });
      return;
    }

    this.authService.registrarUsuario(
      this.nombre,
      this.dni,
      this.telefono,
      this.correo,
      this.usuario,
      this.clave,
      this.ciudad
    ).subscribe({
      next: (response: any) => {
        if (response.estado === 'OK') {
          Swal.fire({
            icon: 'success',
            title: '¡Usuario registrado!',
            text: response.mensaje,
            timer: 1500,
            showConfirmButton: false
          }).then(() => {
            this.router.navigate(['/login']);
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: response.mensaje
          });
        }
      },
      error: (err: any) => {
        console.error('Error al registrar usuario:', err);
        let mensaje = 'Error en el servidor, intenta más tarde';
        if (err.error && err.error.mensaje) {
          mensaje = err.error.mensaje;
        }

        Swal.fire({
          icon: 'error',
          title: 'Error de servidor',
          text: mensaje
        });
      }
    });
  }
}

}
