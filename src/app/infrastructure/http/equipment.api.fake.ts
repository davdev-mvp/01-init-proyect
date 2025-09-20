import { Injectable } from '@angular/core';
import { EquipmentDTO } from '../../shared/contracts/EquipmentContract';
import { BehaviorSubject, delay, Observable, of } from 'rxjs';

const LATENCY = 250; //miliseconds

const MOCK: EquipmentDTO[]= [
  {
    id: '1',
    assetTag: 'PC-001',
    serialNumber: 'SN-ABC',
    model: 'Model A',
    type: "Laptop",
    status: 'Active',
    locationId: "New York",
    purchaseDate: '2025-01-10T00:00:00.000Z',
    warrantyEnd: new Date('2026-01-10T00:00:00.000Z'),
    metadata: new Map<string, any>([['color', 'black'], ['RAM', '16GB']])
  }
]

@Injectable({
  providedIn: 'root'
})
export class EquipmentApiFake {
  private store$ = new BehaviorSubject<EquipmentDTO[]>(MOCK);
  

  public getById(id: string):Observable<EquipmentDTO | undefined> {
    const found = this.store$.value.find(e => e.id == id);

    return of(found).pipe(delay(LATENCY));
  }
}
