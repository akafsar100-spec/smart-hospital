import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-system-update',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './system-update.html',
  styleUrl: './system-update.css',
})
export class SystemUpdate {

}
