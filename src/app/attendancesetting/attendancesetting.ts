import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-attendancesetting',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './attendancesetting.html',
  styleUrl: './attendancesetting.css',
})
export class Attendancesetting {

}
