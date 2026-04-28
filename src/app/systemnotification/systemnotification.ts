import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-systemnotification',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './systemnotification.html',
  styleUrl: './systemnotification.css',
})
export class SystemNotification {

}
