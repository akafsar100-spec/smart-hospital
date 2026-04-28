import { Component } from '@angular/core';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-modules',
  imports: [SettingsContainer],
  templateUrl: './modules.html',
  styleUrl: './modules.css',
})
export class Modules {

}
