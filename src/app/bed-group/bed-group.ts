import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BedSidebar } from "../bed-sidebar/bed-sidebar";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bed-group',
  imports: [BedSidebar, CommonModule, FormsModule],
  templateUrl: './bed-group.html',
  styleUrl: './bed-group.css',
})
export class BedGroup {
  bedGroups = [
    { name: 'VIP Ward', floor: 'Ground Floor', description: 'A palliative or hospice unit is where end-of-life care is provided if you have a life-limiting illness, which may or may not be cancer-related. Hospice and palliative care focus on providing comfort a' },
    { name: 'Private Ward', floor: '3rd Floor', description: 'The operating room (OR) is where both inpatient and outpatient surgeries are performed.' },
    { name: 'General Ward Male', floor: '3rd Floor', description: '' },
    { name: 'ICU', floor: '2nd Floor', description: "The intensive care unit (ICU) is where you're sent if you require close monitoring. The ICU is also referred to as a critical care unit. 2 Nurses in the ICU typically have just one or two patients, so" },
    { name: 'NICU', floor: '2nd Floor', description: "The NICU may be either the neurological intensive care unit or the neonatal intensive care unit, depending on whether the facility treats adults or children. In some facilities, the neurological ICU i" },
    { name: 'AC (Normal)', floor: '1st Floor', description: '' },
    { name: 'Non AC', floor: '4th Floor', description: '' }
  ];

  selectedBedGroup: any = null;
  isEditModalOpen = false;
  isDeleteModalOpen = false;
  isAddModalOpen = false;

  newBedGroup = {
    name: '',
    floor: 'Ground Floor',
    description: ''
  };

  openAddModal() {
    this.newBedGroup = {
      name: '',
      floor: 'Ground Floor',
      description: ''
    };
    this.isAddModalOpen = true;
  }

  closeAddModal() {
    this.isAddModalOpen = false;
  }

  addBedGroup() {
    if (this.newBedGroup.name) {
      this.bedGroups.push({ ...this.newBedGroup });
      this.closeAddModal();
    }
  }

  openEditModal(group: any) {
    this.selectedBedGroup = group;
    this.isEditModalOpen = true;
  }

  closeEditModal() {
    this.isEditModalOpen = false;
  }

  openDeleteModal(group: any) {
    this.selectedBedGroup = group;
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal() {
    this.isDeleteModalOpen = false;
  }

  deleteBedGroup() {
    this.bedGroups = this.bedGroups.filter(bg => bg !== this.selectedBedGroup);
    this.closeDeleteModal();
  }
}
