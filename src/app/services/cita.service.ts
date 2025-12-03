import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CitaService {



   private apiUrl = 'http://localhost:8080/api/citas';
  private baseUrl = 'http://localhost:8080/api/mascotas';
  constructor(private http: HttpClient) {}

 listarCitas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/listar`);
  }

listarMascotasPorCliente(idCliente: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/cliente/${idCliente}`);
  }
  // Opcional: eliminar cita
  eliminarCita(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/eliminar/${id}`, { responseType: 'text' });
  }

  // Opcional: actualizar cita
  actualizarCita(id: number, cita: any): Observable<string> {
    return this.http.put(`${this.apiUrl}/actualizar/${id}`, cita, { responseType: 'text' });
  }

   listarClientes() {
    return this.http.get<any[]>(`http://localhost:8080/api/clientes/listar`);
  }

  registrarCita(cita: any) {
    return this.http.post(`${this.apiUrl}/citas`, cita);
  }
}
