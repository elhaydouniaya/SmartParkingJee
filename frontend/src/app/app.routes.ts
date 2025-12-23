import { Routes } from '@angular/router';
import { ParkingListComponent } from './components/parking-list/parking-list.component';
import { ReservationComponent } from './components/reservation/reservation.component';
import { ReservationListComponent } from './components/reservation-list/reservation-list.component';

export const routes: Routes = [
    { path: '', component: ParkingListComponent },
    { path: 'reserve/:id', component: ReservationComponent },
    { path: 'reservations', component: ReservationListComponent },
    { path: '**', redirectTo: '' }
];
