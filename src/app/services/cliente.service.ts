import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private baseUrl = 'http://localhost:8080/api';
    private apiUrl = 'http://localhost:8080/api/clientes';

  constructor(private http: HttpClient) {}

  registrarCliente(cliente: any): Observable<string> {
    return this.http.post(`${this.apiUrl}/registrar`, cliente, { responseType: 'text' });
  }
 listarClientes(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/listar`);
}

  actualizarCliente(cliente: any): Observable<string> {
    return this.http.put(
      `${this.apiUrl}/actualizar/${cliente.id_cliente}`,
      cliente,
      { responseType: 'text' as 'json' }
    ) as Observable<string>;
  }

  // ✔ PUT con respuesta tipo texto
  inhabilitar(id_cliente: number): Observable<string> {
    return this.http.put(
      `${this.apiUrl}/inhabilitar/${id_cliente}`,
      {},
      { responseType: 'text' as 'json' }
    ) as Observable<string>;
  }

habilitar(id: number) {
  return this.http.put(`http://localhost:8080/api/clientes/habilitar/${id}`, null, { responseType: 'text' });
}




  getMascotas(clienteId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/clientes/${clienteId}/mascotas`);
  }


}
