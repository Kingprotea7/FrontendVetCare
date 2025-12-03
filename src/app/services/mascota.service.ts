import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota } from '../citas/citas.component';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {

  private apiUrl = 'http://localhost:8080/api/mascotas';
 private clienteUrl = 'http://localhost:8080/api/clientes/listar2';

  private baseUrl = 'http://localhost:8080/api/mascotas/listar';
  constructor(private http: HttpClient) {}

  registrarMascota(mascota: any): Observable<string> {
    return this.http.post(`${this.apiUrl}/registrar`, mascota, { responseType: 'text' });
  }

  listarMascotas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/listar`);
  }

editarMascota(id: number, mascota: any): Observable<string> {
  return this.http.put(`${this.apiUrl}/editar/${id}`, mascota, { responseType: 'text' });
}

eliminarMascota(id: number): Observable<string> {
  return this.http.delete(`${this.apiUrl}/eliminar/${id}`, { responseType: 'text' });
}
 listarClientes(): Observable<any[]> {
    return this.http.get<any[]>(this.clienteUrl);
  }
  listarMascotasPorCliente(idCliente: number) {
  return this.http.get<any[]>(`http://localhost:8080/api/mascotas/cliente/${idCliente}`);
}
  listarMascotas2(): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.baseUrl);
  }
}
