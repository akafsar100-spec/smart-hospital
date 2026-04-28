import { Component } from '@angular/core';
import { PhfSidebar } from '../phf-sidebar/phf-sidebar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-recepit',
  imports: [PhfSidebar, CommonModule],
  templateUrl: './payment-recepit.html',
  styleUrl: './payment-recepit.css',
})
export class PaymentRecepit {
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
