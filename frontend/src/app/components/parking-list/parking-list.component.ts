import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ParkingService } from '../../services/parking.service';
import { ParkingSpot } from '../../models/parking-spot.model';

@Component({
    selector: 'app-parking-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './parking-list.component.html',
    styleUrl: './parking-list.component.css'
})
export class ParkingListComponent implements OnInit {
    parkingSpots: ParkingSpot[] = [];

    constructor(
        private parkingService: ParkingService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.parkingService.getParkingSpots().subscribe(spots => {
            this.parkingSpots = spots;
        });
    }

    getAvailableCount(parkingName: string): number {
        return this.parkingSpots.filter(s => s.parkingName === parkingName && s.status === 'Available').length;
    }

    reserveSpot(id: number): void {
        this.router.navigate(['/reserve', id]);
    }
}
