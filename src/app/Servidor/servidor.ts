import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Muebles } from '../Entidad/muebles';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Servidor {

  constructor(private http: HttpClient) { }
  url = 'http://localhost:8004/Muebles/';
  
  listarMuebles() {
    return this.http.get<Muebles[]>(this.url + 'listar');
  }

  buscarMueble(id: number) {
    return this.http.get<Muebles[]>(this.url + 'buscar/' + id);
  }
//HttpResponse<any> es para obtener la respuesta completa del servidor, incluyendo el status 
// code y los headers, en lugar de solo el cuerpo de la respuesta.
//any se utiliza para indicar que el tipo de datos de la respuesta puede ser cualquier cosa,
//  lo que es útil cuando no se conoce de antemano el formato exacto de la respuesta del servidor.
  guardarMueble(mueble: Muebles): Observable<HttpResponse<any>> {
  return this.http.post<any>(this.url + 'guardar', mueble, {
    // observe: 'response' indica que queremos obtener la respuesta completa del servidor,
    observe: 'response',
    // responseType: 'text' as 'json' se utiliza para indicar que esperamos una respuesta de tipo texto, 
    // pero que queremos tratarla como JSON. Esto es útil cuando el servidor devuelve una respuesta en formato de texto,
    //  pero queremos procesarla como un objeto JSON en nuestro código.
    responseType: 'text' as 'json',
  });
}

editarMueble(mueble: Muebles): Observable<HttpResponse<any>> {
  return this.http.put<any>(this.url + 'editar', mueble, {
    observe: 'response',
    responseType: 'text' as 'json',
  });
}

eliminarMueble(id: number): Observable<HttpResponse<String>> {
  return this.http.delete<String>(this.url + 'eliminar/' + id, {
    observe: 'response',
    responseType: 'text' as 'json',
  });
}

buscarPorTipo(tipo: string) {
  return this.http.get<Muebles>(this.url + 'buscar-tipo/' + tipo);
}

buscarPorArea(area: string) {
  return this.http.get<Muebles[]>(this.url + 'buscar-area?area=' + area);
}
    
}
