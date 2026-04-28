import { Component } from '@angular/core';
import { BedSidebar } from "../bed-sidebar/bed-sidebar";

@Component({
  selector: 'app-bed-status',
  imports: [BedSidebar],
  templateUrl: './bed-status.html',
  styleUrl: './bed-status.css',
})
export class BedStatus {

}
