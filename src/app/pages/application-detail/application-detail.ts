import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-application-detail',
  imports: [RouterLink, SectionHeading],
  templateUrl: './application-detail.html',
  styleUrl: './application-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApplicationDetail {
  protected readonly screenshots = [
    {
      src: 'assets/aplicacion/1.png',
      title: 'Separación en origen',
      alt: 'Juego para clasificar residuos en reciclables, compostables y no reciclables.',
      width: 836,
      height: 1674,
    },
    {
      src: 'assets/aplicacion/2.png',
      title: 'Planta de clasificación',
      alt: 'Juego con una cinta transportadora para separar plástico, papel y cartón, metal y vidrio.',
      width: 836,
      height: 1684,
    },
    {
      src: 'assets/aplicacion/3.png',
      title: 'Relleno sanitario',
      alt: 'Juego de encastre de residuos para aprender sobre la compactación en un relleno sanitario.',
      width: 836,
      height: 1666,
    },
    {
      src: 'assets/aplicacion/4.png',
      title: 'Ranking provincial',
      alt: 'Tabla de posiciones de la comunidad jujeña con puntos y escuelas representadas.',
      width: 834,
      height: 1666,
    },
  ] as const;

  protected readonly features = [
    {
      number: '01',
      title: 'Desafíos interactivos',
      description: 'Actividades breves para incorporar conceptos mientras se juega.',
    },
    {
      number: '02',
      title: 'Puntos y ranking',
      description: 'Una experiencia que reconoce el avance y estimula la participación.',
    },
    {
      number: '03',
      title: 'Contenido situado',
      description: 'Ejemplos y desafíos conectados con la realidad de Jujuy.',
    },
  ] as const;
}
