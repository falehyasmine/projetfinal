"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFailureCodeDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_failure_code_dto_1 = require("./create-failure-code.dto");
class UpdateFailureCodeDto extends (0, mapped_types_1.PartialType)(create_failure_code_dto_1.CreateFailureCodeDto) {
}
exports.UpdateFailureCodeDto = UpdateFailureCodeDto;
//# sourceMappingURL=update-failure-code.dto.js.map