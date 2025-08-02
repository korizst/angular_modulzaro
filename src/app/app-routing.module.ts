import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HosegriadoComponent } from './hosegriado/hosegriado.component';
import { VizsgaeredmenyekComponent } from './vizsgaeredmenyek/vizsgaeredmenyek.component';
import { Hiba404Component } from './hiba404/hiba404.component';

const routes: Routes = [
  {path: "hosegriado", component: HosegriadoComponent},
  {path: "vizsgaeredmenyek", component: VizsgaeredmenyekComponent},
  {path: "hiba404", component: Hiba404Component},
  {path: "**", component: Hiba404Component},
  {path: "", redirectTo:"/hosegriado", pathMatch: "full"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
