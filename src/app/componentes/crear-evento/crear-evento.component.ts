import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crear-evento',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './crear-evento.component.html',
  styleUrls: ['./crear-evento.component.css'],
})
export class CrearEventoComponent {
  evento: any = {
    nombre: '',
    descripcion: '',
    departamento: '',
    municipio: '',
    direccion: '',
    fechaInicio: '',
    fechaFin: '',
    horaInicio: '',
    horaFin: '',
    imagen: null,
  };

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.evento.imagen = file;
    }
  }

  crearEvento() {
    console.log('Datos del evento:', this.evento);
    alert('Evento creado! Revisa la consola.');
    // Aquí puedes enviar el objeto evento a tu API usando HttpClient
  }
}
