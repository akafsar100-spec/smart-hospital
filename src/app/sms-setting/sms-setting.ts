import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";
@Component({
  selector: 'app-sms-setting',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './sms-setting.html',
  styleUrl: './sms-setting.css',
})
export class SmsSetting {

}
