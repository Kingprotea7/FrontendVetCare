import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface LoginResponse {
  id: number;
  nombre: string;
  mensaje: string;
}
@Injectable({
  providedIn: 'root'
})
export class LoginService {

 private apiUrl = 'http://localhost:8080/api/login'; //END POINT DE MI BACKEND//
  private baseUrl = 'http://localhost:8080/api/usuarios';
  constructor(private http: HttpClient) { }

  login(usuario: string, clave: string): Observable<LoginResponse> {
    const body = { usuario, clave };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<LoginResponse>(this.apiUrl, body, { headers });
  }



  registrarUsuario(nombre: string, dni: string, telefono: string, correo: string, usuario: string, ciudad:string,clave: string): Observable<any> {
    const body = { nombre, dni, telefono, correo, usuario,ciudad, clave };
    return this.http.post(`${this.baseUrl}/registrar`, body);
  }
}
