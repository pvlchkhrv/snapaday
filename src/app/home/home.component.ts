import { Component } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Snapaday</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content></ion-content>
  `,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export default class HomeComponent {
}
