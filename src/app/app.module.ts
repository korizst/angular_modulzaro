import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HosegriadoComponent } from './hosegriado/hosegriado.component';
import { VizsgaeredmenyekComponent } from './vizsgaeredmenyek/vizsgaeredmenyek.component';
import { Hiba404Component } from './hiba404/hiba404.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    HosegriadoComponent,
    VizsgaeredmenyekComponent,
    Hiba404Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
