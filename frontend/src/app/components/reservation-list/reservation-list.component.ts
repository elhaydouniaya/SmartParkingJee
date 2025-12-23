import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService, ReservationRecord } from '../../services/reservation.service';

@Component({
    selector: 'app-reservation-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './reservation-list.component.html',
    styleUrl: './reservation-list.component.css'
})
export class ReservationListComponent implements OnInit {
    reservations: ReservationRecord[] = [];

    constructor(private reservationService: ReservationService) { }

    ngOnInit(): void {
        this.reservationService.getReservations().subscribe(res => {
            this.reservations = res;
        });
    }

    deleteReservation(id: number): void {
        if (confirm('Are you sure you want to delete this reservation?')) {
            this.reservationService.deleteReservation(id);
        }
    }

    editReservation(res: ReservationRecord): void {
        const newPlate = prompt('Enter new License Plate:', res.licensePlate);
        if (newPlate !== null) {
            this.reservationService.updateReservation(res.id, { licensePlate: newPlate });
        }
    }
}
