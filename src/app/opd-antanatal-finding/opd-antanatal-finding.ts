import { Component } from '@angular/core';
import { PhfSidebar } from '../phf-sidebar/phf-sidebar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-opd-antanatal-finding',
  imports: [PhfSidebar, CommonModule],
  templateUrl: './opd-antanatal-finding.html',
  styleUrl: './opd-antanatal-finding.css',
})
export class OpdAntanatalFinding {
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
