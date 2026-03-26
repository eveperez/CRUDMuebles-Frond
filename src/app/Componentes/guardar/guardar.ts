import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Route, Router } from '@angular/router';
// Adjust the path as needed
import { HttpResponse } from '@angular/common/http';
import { Servidor } from '../../Servidor/servidor';
import { Muebles } from '../../Entidad/muebles';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar',
  imports: [FormsModule],
  templateUrl: './guardar.html',
  styleUrl: './guardar.css',
})
export class Guardar {
  constructor(private router: Router, private service: Servidor) {}

  mueble : Muebles = new Muebles();

  guardar() {
    this.service.guardarMueble(this.mueble).subscribe({
      next: (response: HttpResponse<any>) => {
        Swal.fire({
          title: 'Guardado!',
          text: 'El mueble se guardo con exito!',
          icon: 'success',
          showConfirmButton: false,
          timer: 3000
        });
        this.router.navigate(['listar']);
      },

      error: (error) => {
        if (error.status === 409) {
          Swal.fire({
            title: 'Error',
            text: JSON.stringify(error.error),
            icon: 'error',
            showConfirmButton: false,
            timer: 3000
          });
        }
      },
      complete: () => {
        console.log('La petición de guardado completada');
      }   
    })
  }

  cancelar() {
    Swal.fire({
      title: 'cancelado',
      text: 'se ha cancelado el registro...',
      icon: 'warning',
    });
    this.router.navigate(['listar']);
  }
}
