import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BedSidebar } from "../bed-sidebar/bed-sidebar";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-floor',
  imports: [BedSidebar, CommonModule, FormsModule],
  templateUrl: './floor.html',
  styleUrl: './floor.css',
})
export class Floor {
  floors = [
    { name: '4th Floor', description: 'The coronary/cardiac care unit (CCU) is a specialized intensive care unit for cardiac issues. If you have heart disease, experienced a cardiac event such as a heart attack, or if you\'re recovering from open-heart surgery, you may be treated in the CCU. In some facilities, a separate open-heart recovery unit may be utilized for surgical patients.' },
    { name: '3rd Floor', description: 'A palliative or hospice unit is where end-of-life care is provided if you have a life-limiting illness, which may or may not be cancer-related. Hospice and palliative care focus on providing comfort and quality of life. In some facilities, oncology and hospice/palliative care may be provided in the same unit.' },
    { name: '2nd Floor', description: 'The pediatric intensive care unit (PICU) where children receive critical care. Depending on the facility, newborns may be treated in a PICU or a neonatal ICU. Smaller facilities may have a PICU only, while larger facilities may offer both a PICU and a neonatal ICU.' },
    { name: '1st Floor', description: 'Neonatal intensive care units (NICUs) which provide care for newborn infants.' },
    { name: 'Ground Floor', description: 'A good choice here would be luxury vinyl tile (LVT), vinyl composition tile (VCT), sheet vinyl, rubber, or linoleum.' }
  ];

  selectedFloor: any = null;
  isEditModalOpen = false;
  isDeleteModalOpen = false;
  isAddModalOpen = false;

  newFloor = {
    name: '',
    description: ''
  };

  openAddModal() {
    this.newFloor = {
      name: '',
      description: ''
    };
    this.isAddModalOpen = true;
  }

  closeAddModal() {
    this.isAddModalOpen = false;
  }

  addFloor() {
    if (this.newFloor.name) {
      this.floors.push({ ...this.newFloor });
      this.closeAddModal();
    }
  }

  openEditModal(floor: any) {
    this.selectedFloor = floor;
    this.isEditModalOpen = true;
  }

  closeEditModal() {
    this.isEditModalOpen = false;
  }

  openDeleteModal(floor: any) {
    this.selectedFloor = floor;
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal() {
    this.isDeleteModalOpen = false;
  }

  deleteFloor() {
    this.floors = this.floors.filter(f => f !== this.selectedFloor);
    this.closeDeleteModal();
  }
}
