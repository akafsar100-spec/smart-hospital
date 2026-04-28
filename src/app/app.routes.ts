import { Routes } from '@angular/router';
import { Dashbord } from './dashbord/dashbord';
import { Frontoffice } from './frontoffice/frontoffice';
import { Layout } from './layout/layout';
import { Appointment } from './appointment/appointment';
import { Generalsetting } from './generalsetting/generalsetting';
import { Attendancesetting } from './attendancesetting/attendancesetting';
import { SystemNotification } from './systemnotification/systemnotification';
import { SmsSetting } from './sms-setting/sms-setting';
import { EmailSetting } from './email-setting/email-setting';
import { PaymentMethod } from './payment-method/payment-method';
import { SystemUpdate } from './system-update/system-update';
import { CaptchaSetting } from './captcha-setting/captcha-setting';
import { User } from './user/user';
import { NotificationSetting } from './notification-setting/notification-setting';
import { FrontCmsSetting } from './front-cms-setting/front-cms-setting';
import { PrefixSetting } from './prefix-setting/prefix-setting';
import { RolePermission } from './role-permission/role-permission';
import { BackupRestore } from './backup-restore/backup-restore';
import { Language } from './language/language';
import { Addons } from './addons/addons';
import { Modules } from './modules/modules';
import { Patient } from './patient/patient';
import { Charges } from './charges/charges';
import { ChargeCategory } from './charge-category/charge-category';
import { ChargeType } from './charge-type/charge-type';
import { TaxCategory } from './tax-category/tax-category';
import { UnitType } from './unit-type/unit-type';
import { BedStatus } from './bed-status/bed-status';
import { Bed } from './bed/bed';
import { BedType } from './bed-type/bed-type';
import { BedGroup } from './bed-group/bed-group';
import { Floor } from './floor/floor';
import { PhfAppointment } from './phf-appointment/phf-appointment';
import { OpdPrescription } from './opd-prescription/opd-prescription';
import { OpdBill } from './opd-bill/opd-bill';
import { IpdPrescription } from './ipd-prescription/ipd-prescription';
import { IpdBill } from './ipd-bill/ipd-bill';
import { BillSummary } from './bill-summary/bill-summary';
import { PharmacyBill } from './pharmacy-bill/pharmacy-bill';
import { Payslip } from './payslip/payslip';
import { PaymentRecepit } from './payment-recepit/payment-recepit';
import { BirthRecord } from './birth-record/birth-record';
import { DeathRecord } from './death-record/death-record';
import { Pathology } from './pathology/pathology';
import { Radiology } from './radiology/radiology';
import { Operation } from './operation/operation';
import { BloodBank } from './blood-bank/blood-bank';
import { Ambulance } from './ambulance/ambulance';
import { DischargeCard } from './discharge-card/discharge-card';
import { OpdAntanatalFinding } from './opd-antanatal-finding/opd-antanatal-finding';
import { ObstetricHistory } from './obstetric-history/obstetric-history';
import { IpdAntenatalFinding } from './ipd-antenatal-finding/ipd-antenatal-finding';
import { FoPurpose } from './fo-purpose/fo-purpose';
import { FoComplainType } from './fo-complain-type/fo-complain-type';
import { FoSource } from './fo-source/fo-source';
import { Login } from './login/login';
import { UserLogin } from './user-login/user-login';
import { ForgotPassword } from './forgot-password/forgot-password';
import { Profile } from './profile/profile';
import { ProfileEdit } from './profile-edit/profile-edit';




export const routes: Routes = [

    
    { path: 'login', component: Login, title: 'Login Page' },
    { path: 'user-login', component: UserLogin, title: 'User Login' },
    { path: 'forgot-password', component: ForgotPassword, title: 'Forgot Password' },
    { path: '', redirectTo: 'login', pathMatch: 'full' },

    {
        path: 'main', component: Layout,
        children: [
            { path: 'd', component: Dashbord },
            { path: 'p', component: Patient },
            { path: 'a', component: Appointment },
            { path: 'fo', component: Frontoffice },
            { path: 'gs', component: Generalsetting },
            { path: 'as', component: Attendancesetting },
            { path: 'sn', component:  SystemNotification},
            { path: 'sms', component: SmsSetting },
            { path: 'email', component: EmailSetting },
            { path: 'payment', component: PaymentMethod },
            { path: 'captcha', component: CaptchaSetting },
            { path: 'update', component: SystemUpdate },
            { path: 'ns', component: NotificationSetting },
            { path: 'cms', component: FrontCmsSetting },
            { path: 'prefix', component: PrefixSetting },
            { path: 'user', component: User },
            { path: 'rp', component: RolePermission },
            { path: 'lang', component: Language },
            { path: 'br', component: BackupRestore },
            { path: 'addons', component: Addons },
            { path: 'modules', component: Modules },
            { path: 'chrg', component: Charges },
            { path: 'chrgcat', component: ChargeCategory }, 
            { path: 'chrgtype', component: ChargeType },
            { path: 'tax', component: TaxCategory },
            { path: 'unit', component: UnitType },
            { path: 'bedstatus', component: BedStatus },
            { path: 'bed', component: Bed },
            { path: 'bedtype', component: BedType },
            { path: 'bedgrp', component: BedGroup },
            { path: 'floor', component: Floor },
            { path: 'phf', component: PhfAppointment },
            { path: 'opd-prescription', component: OpdPrescription },
            { path: 'opd-bill', component: OpdBill },
            { path: 'ipd-prescription', component: IpdPrescription },
            { path: 'ipd-bill', component: IpdBill },
            { path: 'billsummary', component: BillSummary },
            { path: 'pharmacy-bill', component: PharmacyBill },
            { path: 'payslip', component: Payslip },
            { path: 'payment-receipt', component: PaymentRecepit },
            { path: 'birth-record', component: BirthRecord },
            { path: 'death-record', component: DeathRecord },
            { path: 'pathology-phf', component: Pathology },
            { path: 'radiology-phf', component: Radiology },
            { path: 'operation-phf', component: Operation },
            { path: 'blood-bank-phf', component: BloodBank },
            { path: 'ambulance-phf', component: Ambulance },
            { path: 'discharge-card-phf', component: DischargeCard },
            { path: 'opd-antanatal-finding-phf', component: OpdAntanatalFinding },
            { path: 'obstetric-history-phf', component: ObstetricHistory },
            { path: 'ipd-antenatal-finding-phf', component: IpdAntenatalFinding },
            { path: 'fo-purpose', component: FoPurpose },
            { path: 'fo-complain-type', component: FoComplainType },
            { path: 'fo-source', component: FoSource },
            { path: 'profile', component: Profile },
            { path: 'profile-edit', component: ProfileEdit },
        ]
    }
];
