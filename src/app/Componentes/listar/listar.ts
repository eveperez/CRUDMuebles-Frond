import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import { Muebles } from '../../Entidad/muebles';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar',
  standalone: true, // Asegúrate de tener esto si usas imports directos
  imports: [FormsModule, CommonModule],
  templateUrl: './listar.html',
  styleUrl: './listar.css',
})
export class Listar implements OnInit {

  mueble: Muebles = new Muebles();
  muebles: Muebles[] = [];

  constructor(private router: Router, private service: Servidor) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.listarMuebles().subscribe({
      next: (data) => {
        this.muebles = data;
      },
      error: (error) => {
        console.error(error);
        Swal.fire({
          title: 'Opps..',
          text: 'No se pudieron cargar los muebles',
          icon: 'error',
          confirmButtonText: 'Aceptar',
        });
      },
      complete: () => {
        console.log('La petición de listar ha finalizado');
      }
    });
  }

  editar(mueble_x: Muebles) {
    Swal.fire({
      title: 'Datos cargados',
      text: 'Los datos del mueble se han cargado correctamente',
      icon: 'success',
      showConfirmButton: false,
      timer: 1500, // Un poco más rápido para mejorar la experiencia
    }).then(() => {
      // Guardamos el objeto en el storage para leerlo en el componente de edición
      localStorage.setItem('mueble_key', JSON.stringify(mueble_x));
      this.router.navigate(['editar']);
    });
  }

  eliminar(mueble: Muebles) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: '¡No podrás revertir la eliminación!',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#d33',
      confirmButtonColor: '#14f50c',
      confirmButtonText: 'Sí, elimínalo!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminarMueble(mueble.id).subscribe({
          next: () => {
            Swal.fire({
              title: '¡Eliminado!',
              text: 'Tu mueble se ha eliminado correctamente.',
              icon: 'success',
            });
            this.listar(); // Recarga la tabla
          },
          error: () => {
            Swal.fire('Error', 'No se pudo eliminar el registro', 'error');
          }
        });
      }
    });
  }

  muebleEncontrado: Muebles = new Muebles();

buscarPorTipo(tipo: string) {
  if (tipo.trim() == '') {
    this.muebleEncontrado.id = 0;
  } else {
    this.service.buscarPorTipo(tipo).subscribe((data) => {
      this.muebleEncontrado = data;
    });
  }
}

buscarPorArea(area: string) {
  if (area.trim() == '') {
    this.listar();
  } else {
    this.service.buscarPorArea(area).subscribe((data) => {
      this.muebles = data;
    });
  }
}
}