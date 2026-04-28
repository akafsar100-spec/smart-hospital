import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-notification-setting',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './notification-setting.html',
  styleUrl: './notification-setting.css',
})
export class NotificationSetting {

}
