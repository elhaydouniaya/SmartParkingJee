import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ParkingService } from '../../services/parking.service';
import { ReservationService } from '../../services/reservation.service';
import { ParkingSpot } from '../../models/parking-spot.model';

@Component({
    selector: 'app-reservation',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './reservation.component.html',
    styleUrl: './reservation.component.css'
})
export class ReservationComponent implements OnInit {
    spot?: ParkingSpot;
    reservation = {
        startTime: '',
        endTime: '',
        licensePlate: ''
    };

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private parkingService: ParkingService,
        private reservationService: ReservationService
    ) { }

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.parkingService.getParkingSpotById(id).subscribe(spot => {
            this.spot = spot;
        });
    }

    onSubmit(): void {
        if (this.spot) {
            this.reservationService.addReservation({
                spotId: this.spot.id,
                spotName: this.spot.name,
                parkingName: this.spot.parkingName,
                licensePlate: this.reservation.licensePlate,
                startTime: this.reservation.startTime,
                endTime: this.reservation.endTime
            });
            // Update the spot status in real-time
            this.parkingService.updateSpotStatus(this.spot.id, 'Reserved');
            alert('Reservation successful!');
            this.router.navigate(['/reservations']);
        }
    }
}
