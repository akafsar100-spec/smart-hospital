import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-prefix-setting',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './prefix-setting.html',
  styleUrl: './prefix-setting.css',
})
export class PrefixSetting {

}
