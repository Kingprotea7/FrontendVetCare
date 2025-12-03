import { Component } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginResponse, LoginService } from '../services/login.service';
import Swal from 'sweetalert2'
@Component({
  selector: 'app-login',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
 usuario: string = '';
  clave: string = '';
  errorMessage: string = '';

  constructor(private authService: LoginService, private router: Router) {}
ngOnInit() {
  const token = localStorage.getItem('usuarioId');
  if (token) {
    this.router.navigate(['/dashboard']);
  }
}
onSubmit(form: NgForm) {
  if (form.valid) {
    this.authService.login(this.usuario, this.clave).subscribe({
      next: (response: LoginResponse) => {
        let mensajeUsuario = '';
        let loginExitoso = false;

        // Mapear los mensajes del procedimiento a textos amigables
        switch (response.mensaje) {
          case 'LOGIN_EXITOSO':
            mensajeUsuario = `Bienvenido ${response.nombre}`;
            loginExitoso = true;
            break;
          case 'USUARIO_NO_EXISTE':
            mensajeUsuario = 'El usuario no existe';
            break;
          case 'CLAVE_INCORRECTA':
            mensajeUsuario = 'La contraseña es incorrecta';
            break;
          default:
            mensajeUsuario = 'Error desconocido';
        }

        if (loginExitoso) {
          // Guardar datos en localStorage y redirigir
          localStorage.setItem('usuarioId', response.id?.toString() || '');
          localStorage.setItem('usuarioNombre', response.nombre || '');
          Swal.fire({
            icon: 'success',
            title: '¡Éxito!',
            text: mensajeUsuario,
            timer: 1500,
            showConfirmButton: false
          }).then(() => {
            this.router.navigate(['/dashboard']);
          });
        } else {
          // Mostrar error
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: mensajeUsuario
          });
          this.errorMessage = mensajeUsuario;
        }
      },
      error: (err) => {
        console.error('Error de login (servidor):', err);
        Swal.fire({
          icon: 'error',
          title: 'Error de servidor',
          text: 'Intenta más tarde'
        });
        this.errorMessage = 'Error en el servidor, intenta más tarde';
      }
    });
  }
}

}
