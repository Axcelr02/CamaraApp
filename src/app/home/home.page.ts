import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonImg
} from '@ionic/angular';

import {
  Camera,
  CameraResultType,
  CameraSource
} from '@capacitor/camera';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonImg
  ]
})
export class HomePage {

  photoUrl: string | undefined;

  async takePhoto() {
    alert('El botón está funcionando');

    try {
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        saveToGallery: true
      });

      this.photoUrl = photo.dataUrl;

    } catch (error) {
      alert('Error al abrir la cámara: ' + JSON.stringify(error));
      console.error('Error de cámara:', error);
    }
  }

  resetPhoto() {
    this.photoUrl = undefined;
  }
}
