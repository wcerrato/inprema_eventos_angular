import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  modo: 'login' | 'registro' | 'recuperar' = 'login';
  titulo = 'Inicio Sesión';

  usuario = {
    nombre: '',
    email: '',
    password: '',
  };

  cambiarModo(nuevoModo: 'login' | 'registro' | 'recuperar') {
    this.modo = nuevoModo;
    if (nuevoModo === 'login') this.titulo = 'Inicio Sesión';
    if (nuevoModo === 'registro') this.titulo = 'Registro de Usuario';
    if (nuevoModo === 'recuperar') this.titulo = 'Recuperar Contraseña';
  }

  enviarFormulario() {
    console.log('Datos enviados:', this.usuario, 'Modo:', this.modo);
    // Aquí podrías validar credenciales. Por ahora navegamos a crear-evento.
    this.router.navigateByUrl('/crear-evento');
  }

  constructor(private router: Router) {}

  cancelar() {
    // limpiar campos y volver a la lista de eventos
    this.usuario = { nombre: '', email: '', password: '' };
    this.router.navigateByUrl('/');
  }
}
