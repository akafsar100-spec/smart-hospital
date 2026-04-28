import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-edit.html',
  styleUrl: './profile-edit.css'
})
export class ProfileEdit {
  staffData = {
    staffId: '9001',
    role: 'Super Admin',
    designation: '',
    department: '',
    specialist: '',
    firstName: 'Super Admin',
    lastName: '',
    fatherName: '',
    motherName: '',
    gender: 'Male',
    maritalStatus: '',
    bloodGroup: '',
    dob: '1983-08-15',
    dateOfJoining: '',
    phone: '9686576776',
    emergencyContact: '9686576776',
    email: 'superadmin@gmail.com',
    currentAddress: '86 Magic Mention, CA',
    permanentAddress: '86 Magic Mention, CA',
    qualification: 'MS',
    workExperience: '10',
    specialization: '',
    panNumber: 'FGFG56767',
    nationalId: '787686866',
    localId: '0761-64613'
  };

  saveProfile() {
    console.log('Saving profile data:', this.staffData);
    alert('Profile saved successfully!');
  }
}
