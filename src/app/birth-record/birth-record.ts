import { Component } from '@angular/core';
import { PhfSidebar } from '../phf-sidebar/phf-sidebar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-birth-record',
  imports: [PhfSidebar, CommonModule],
  templateUrl: './birth-record.html',
  styleUrl: './birth-record.css',
})
export class BirthRecord {
  selectedImage: string | any = null;

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }
}
