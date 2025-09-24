import {Component} from '@angular/core';
import {IPregunta} from '../model/pregunta-componentes';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-pregunta',
    imports: [],
    templateUrl : './pregunta.html',
    styleUrl : './pregunta.css'
})

export class Pregunta {

    public pregunta : IPregunta ={
    text : '¿Cual es la capital de España?',
    opcionCorrecta : 1,
    opcionesRespuesta : ['Zaragoza', 'Madrid', 'Barcelona', 'Bilbao']



    }
    public respuestaSeleccionada: boolean = false;
    public respuestaCorrecta: boolean = false;

    getSeleccionarRespuesta( valor : number){
      this.respuestaCorrecta = valor === this.pregunta.opcionCorrecta
      this.respuestaCorrecta = true;
      if(valor === 1){
        Swal.fire('Repuesta Correcta');
      }else{
        Swal.fire('Repuesta Incorrecta')
      }
    }

  }
