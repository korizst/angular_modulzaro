import { Component } from '@angular/core';

@Component({
  selector: 'app-hosegriado',
  standalone: false,
  templateUrl: './hosegriado.component.html',
  styleUrl: './hosegriado.component.css'
})
export class HosegriadoComponent {
  elso_nap!:number;
  masodik_nap!:number;
  harmadik_nap!:number;
  uzenet!:string;
  riasztas!:string
  eredmenyLog:string[] = [];
  formKesz:boolean = false;

  aktualisRiadoSzint():void {

    if (
      this.elso_nap != null &&
      this.masodik_nap != null &&
      this.harmadik_nap != null
    ) {
      this.formKesz = true;
      this.uzenet += ""
      if (this.elso_nap > 27 && this.masodik_nap > 27 && this.harmadik_nap > 27) {
        this.riasztas = "3. szintű";
      }
      else if (this.elso_nap > 25 && this.masodik_nap > 25 && this.harmadik_nap > 25) {
        this.riasztas = "2. szintű";
      }
      else if (this.elso_nap > 25 || this.masodik_nap > 25 || this.harmadik_nap > 25) {
        this.riasztas = "1. szintű";
      }
      else {
        this.riasztas = "0. szintű";
      }
    } else {
      this.uzenet = "";
    }
    this.uzenet = `Az aktuális hőségriadó szintje: ${this.riasztas}`;
  }

  EredmenyMentes():void {
      this.eredmenyLog.push(`${this.elso_nap}, ${this.masodik_nap} és ${this.harmadik_nap} esetén ${this.riasztas} hőségriadó volt elrendelve`);
      console.log(this.eredmenyLog);
  }

}
