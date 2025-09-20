import { Equipment } from "../../domain/models/equipment.model";
import { EquipmentDTO } from "../../shared/contracts/EquipmentContract";

export const EquipmenrMapper = {
    toModel(dto: EquipmentDTO): Equipment {
        return new Equipment(
            dto.id,
            dto.assetTag,
            dto.serialNumber,
            dto.model,
            dto.type,
            dto.status,
            dto.locationId,
            dto.purchaseDate,
            dto.warrantyEnd,
            dto.metadata
        );
    },

    toDTO (model: Equipment): EquipmentDTO {
        return {
            id: model['id'],
            assetTag: model.assetTag,
            serialNumber: model.serialNumber,
            model: model.model,
            type: model.type,
            status: model.status,
            locationId: model.locationId,
            purchaseDate: model.purchaseDate,
            warrantyEnd: model.warrantyEnd,
            metadata: model.metadata

        }
    }
}