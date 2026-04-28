import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-front-cms-setting',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './front-cms-setting.html',
  styleUrl: './front-cms-setting.css',
})
export class FrontCmsSetting {

}
