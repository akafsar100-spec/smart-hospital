import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink,CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  openSubMenus: { [key: string]: boolean } = {};

  toggleSubMenu(menuId: string, event: Event) {
    event.preventDefault();
    this.openSubMenus[menuId] = !this.openSubMenus[menuId];
  }

   isSubMenuOpen(menuId: string): boolean {
    return !!this.openSubMenus[menuId];
  }

}
