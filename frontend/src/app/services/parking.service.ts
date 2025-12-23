import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject, map } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ParkingSpot } from '../models/parking-spot.model';

@Injectable({
    providedIn: 'root'
})
export class ParkingService {
    private apiUrl = 'http://localhost:8081/api/parking';
    private spotsSubject = new BehaviorSubject<ParkingSpot[]>([]);

    constructor(private http: HttpClient) {
        this.loadInitialData();
    }

    private loadInitialData(): void {
        const initialSpots: ParkingSpot[] = [];
        const parkings = [
            { name: 'Morocco Mall P1', city: 'Casablanca', price: 10.0, count: 15 },
            { name: 'Agdal Central', city: 'Rabat', price: 7.0, count: 12 },
            { name: 'Anfa Place', city: 'Casablanca', price: 12.0, count: 10 },
            { name: 'Marina Rabat', city: 'Rabat', price: 8.0, count: 10 },
            { name: 'Gueliz Plaza', city: 'Marrakech', price: 6.0, count: 14 },
            { name: 'Tanger City Center', city: 'Tangier', price: 5.0, count: 12 },
            { name: 'Gauthier Park', city: 'Casablanca', price: 9.0, count: 8 },
            { name: 'Mahaj Riad', city: 'Rabat', price: 10.0, count: 12 }
        ];

        let idCounter = 1;
        parkings.forEach(p => {
            for (let i = 1; i <= p.count; i++) {
                // Make about 70% available
                const isAvail = Math.random() > 0.3;
                const status = isAvail ? 'Available' : (Math.random() > 0.5 ? 'Occupied' : 'Reserved');
                initialSpots.push({
                    id: idCounter++,
                    name: `Spot ${String.fromCharCode(65 + (idCounter % 26))}${i}`,
                    parkingName: p.name,
                    location: `${p.city} - Level ${Math.ceil(i / 4)}`,
                    isAvailable: status === 'Available',
                    status: status as any,
                    pricePerHour: p.price
                });
            }
        });

        this.http.get<ParkingSpot[]>(this.apiUrl).pipe(
            catchError(() => of(initialSpots))
        ).subscribe(spots => {
            this.spotsSubject.next(spots);
        });
    }

    getParkingSpots(): Observable<ParkingSpot[]> {
        return this.spotsSubject.asObservable();
    }

    getParkingSpotById(id: number): Observable<ParkingSpot | undefined> {
        return this.spotsSubject.pipe(
            map(spots => spots.find(s => s.id === id))
        );
    }

    updateSpotStatus(id: number, status: 'Available' | 'Occupied' | 'Reserved'): void {
        const currentSpots = this.spotsSubject.getValue();
        const index = currentSpots.findIndex(s => s.id === id);
        if (index !== -1) {
            currentSpots[index] = {
                ...currentSpots[index],
                status: status,
                isAvailable: status === 'Available'
            };
            this.spotsSubject.next([...currentSpots]);
        }
    }

    getAvailableCountForParking(parkingName: string): Observable<number> {
        return this.spotsSubject.pipe(
            map(spots => spots.filter(s => s.parkingName === parkingName && s.status === 'Available').length)
        );
    }
}
