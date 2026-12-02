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

  photos: string[] = [];

  async takePhoto() {
    try {
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
        saveToGallery: false
      });

      if (photo.dataUrl) {
        this.photoUrl = photo.dataUrl;
        this.photos.unshift(photo.dataUrl);
      }

    } catch (error) {
      console.error('Error al abrir la cámara:', error);
    }
  }

  selectPhoto(photo: string) {
    this.photoUrl = photo;
  }

  resetPhoto() {
    this.photoUrl = undefined;
  }
}