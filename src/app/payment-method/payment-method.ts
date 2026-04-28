import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-payment-method',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './payment-method.html',
  styleUrl: './payment-method.css',
})
export class PaymentMethod {

}
