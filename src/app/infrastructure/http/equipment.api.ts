import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Equipment } from "../../domain/models/equipment.model";
import { EquipmentDTO } from "../../shared/contracts/EquipmentContract";

@Injectable({providedIn: 'root'})
export class EquipmentApi {
    private  http= inject(HttpClient);

    public list () {
        return this.http.get<EquipmentDTO>('/equipment');
    }

    getById(id: string) {
        return this.http.get<EquipmentDTO | undefined>(`/equipment/${id}`

        );
    }
}