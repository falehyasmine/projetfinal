"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductionLineDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_production_line_dto_1 = require("./create-production-line.dto");
class UpdateProductionLineDto extends (0, mapped_types_1.PartialType)(create_production_line_dto_1.CreateProductionLineDto) {
}
exports.UpdateProductionLineDto = UpdateProductionLineDto;
//# sourceMappingURL=update-production-line.dto.js.map