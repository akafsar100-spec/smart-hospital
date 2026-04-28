import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-email-setting',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './email-setting.html',
  styleUrl: './email-setting.css',
})
export class EmailSetting {

}
