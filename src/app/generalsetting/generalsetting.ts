import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from '../settings-container/settings-container';

@Component({
  selector: 'app-generalsetting',
  imports: [RouterLink, SettingsContainer],
  templateUrl: './generalsetting.html',
  styleUrl: './generalsetting.css',
})
export class Generalsetting {

}
