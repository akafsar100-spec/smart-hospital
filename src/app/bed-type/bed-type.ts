import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BedSidebar } from '../bed-sidebar/bed-sidebar';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bed-type',
  imports: [BedSidebar, CommonModule, FormsModule],
  templateUrl: './bed-type.html',
  styleUrl: './bed-type.css',
})
export class BedType {
  bedTypes = [
    { purpose: 'Standard' },
    { purpose: 'VIP' },
    { purpose: 'Normal' }
  ];

  selectedBedType: any = null;
  isEditModalOpen = false;
  isDeleteModalOpen = false;
  isAddModalOpen = false;

  newBedType = {
    purpose: ''
  };

  openAddModal() {
    this.newBedType = { purpose: '' };
    this.isAddModalOpen = true;
  }

  closeAddModal() {
    this.isAddModalOpen = false;
  }

  addBedType() {
    if (this.newBedType.purpose) {
      this.bedTypes.push({ ...this.newBedType });
      this.closeAddModal();
    }
  }

  openEditModal(bedType: any) {
    this.selectedBedType = bedType;
    this.isEditModalOpen = true;
  }

  closeEditModal() {
    this.isEditModalOpen = false;
  }

  openDeleteModal(bedType: any) {
    this.selectedBedType = bedType;
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal() {
    this.isDeleteModalOpen = false;
  }

  deleteBedType() {
    this.bedTypes = this.bedTypes.filter(bt => bt !== this.selectedBedType);
    this.closeDeleteModal();
  }
}
