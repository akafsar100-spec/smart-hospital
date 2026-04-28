import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BedSidebar } from '../bed-sidebar/bed-sidebar';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bed',
  imports: [BedSidebar, CommonModule, FormsModule],
  templateUrl: './bed.html',
  styleUrl: './bed.css',
})

export class Bed {
  beds = [
    { name: 'GF - 101', type: 'Standard', group: 'VIP Ward - Ground Floor', used: true },
    { name: 'TF - 102', type: 'VIP', group: 'Private Ward - 3rd Floor', used: true },
    { name: 'TF - 103', type: 'Normal', group: 'Private Ward - 3rd Floor', used: true },
    { name: 'TF - 104', type: 'Standard', group: 'Private Ward - 3rd Floor', used: true },
    { name: 'SF - 105', type: 'Standard', group: 'ICU - 2nd Floor', used: true },
    { name: 'TF - 106', type: 'VIP', group: 'General Ward Male - 3rd Floor', used: true },
    { name: 'TF - 107', type: 'VIP', group: 'Private Ward - 3rd Floor', used: true },
    { name: 'GF - 108', type: 'Standard', group: 'VIP Ward - Ground Floor', used: true },
    { name: 'GF - 109', type: 'VIP', group: 'VIP Ward - Ground Floor', used: true },
    { name: 'TF - 110', type: 'Normal', group: 'General Ward Male - 3rd Floor', used: true }
  ];

  selectedBed: any = null;
  isEditModalOpen = false;
  isDeleteModalOpen = false;
  isAddModalOpen = false;

  newBed = {
    name: '',
    type: 'Standard',
    group: 'Private Ward - 3rd Floor',
    used: false
  };

  openAddModal() {
    this.newBed = {
      name: '',
      type: 'Standard',
      group: 'Private Ward - 3rd Floor',
      used: false
    };
    this.isAddModalOpen = true;
  }

  closeAddModal() {
    this.isAddModalOpen = false;
  }

  addBed() {
    if (this.newBed.name) {
      this.beds.push({ ...this.newBed });
      this.closeAddModal();
    }
  }

  openEditModal(bed: any) {
    this.selectedBed = bed;
    this.isEditModalOpen = true;
  }

  closeEditModal() {
    this.isEditModalOpen = false;
  }

  openDeleteModal(bed: any) {
    this.selectedBed = bed;
    this.isDeleteModalOpen = true;
  }

  closeDeleteModal() {
    this.isDeleteModalOpen = false;
  }

  deleteBed() {
    this.beds = this.beds.filter(b => b !== this.selectedBed);
    this.closeDeleteModal();
  }
}
