import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { FormsModule } from '@angular/forms';
import { Muebles } from '../../Entidad/muebles';
import { HttpResponse } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar',
  imports: [FormsModule],
  templateUrl: './editar.html',
  styleUrl: './editar.css',
})
export class Editar implements OnInit {
  constructor(
    private router: Router, 
    private Servicio: Servidor) {}

  mueble: Muebles = new Muebles();

  ngOnInit(): void {
    const muebleModificado = localStorage.getItem('mueble_key');
    if (muebleModificado) {
      this.mueble = JSON.parse(muebleModificado);
    }




  }
 
   editar() { 
    this.Servicio.editarMueble(this.mueble).subscribe({
      next: (response:HttpResponse<any>)  => {
        if (response.status === 200) {
          Swal.fire({
            title: 'Editado!',
            text: 'El mueble se editó con éxito!',
            icon: 'success',
            showConfirmButton: false,
            timer: 3000
          });
          this.router.navigate(['listar']);
        }else {
          Swal.fire({
            title: 'Error',
            text: 'No se pudo editar el mueble',
            icon: 'error',
          });
        }
      },
    });

  }
  cancelar() {
    Swal.fire({
      title: 'cancelado',
      text: 'se ha cancelado la edición...',
      icon: 'warning',
    });
    this.router.navigate(['listar']);
  } 


}
