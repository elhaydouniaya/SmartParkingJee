import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ReservationRecord {
    id: number;
    spotId: number;
    spotName: string;
    parkingName: string;
    licensePlate: string;
    startTime: string;
    endTime: string;
    timestamp: Date;
}

@Injectable({
    providedIn: 'root'
})
export class ReservationService {
    private reservations: ReservationRecord[] = [];
    private reservationsSubject = new BehaviorSubject<ReservationRecord[]>([]);

    constructor() {
        // Load from localStorage if available
        const saved = localStorage.getItem('parking_reservations');
        if (saved) {
            this.reservations = JSON.parse(saved);
            this.reservationsSubject.next(this.reservations);
        }
    }

    getReservations(): Observable<ReservationRecord[]> {
        return this.reservationsSubject.asObservable();
    }

    addReservation(reservation: Omit<ReservationRecord, 'id' | 'timestamp'>): void {
        const newReservation: ReservationRecord = {
            ...reservation,
            id: Date.now(),
            timestamp: new Date()
        };
        this.reservations.unshift(newReservation);
        this.save();
        this.reservationsSubject.next(this.reservations);
    }

    deleteReservation(id: number): void {
        this.reservations = this.reservations.filter(r => r.id !== id);
        this.save();
        this.reservationsSubject.next(this.reservations);
    }

    updateReservation(id: number, updated: Partial<ReservationRecord>): void {
        const index = this.reservations.findIndex(r => r.id === id);
        if (index !== -1) {
            this.reservations[index] = { ...this.reservations[index], ...updated };
            this.save();
            this.reservationsSubject.next(this.reservations);
        }
    }

    private save(): void {
        localStorage.setItem('parking_reservations', JSON.stringify(this.reservations));
    }
}
