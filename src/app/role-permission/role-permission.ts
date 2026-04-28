import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SettingsContainer } from "../settings-container/settings-container";

@Component({
  selector: 'app-role-permission',
  standalone: true,
  imports: [RouterLink, SettingsContainer],
  templateUrl: './role-permission.html',
  styleUrl: './role-permission.css',
})
export class RolePermission {

}
