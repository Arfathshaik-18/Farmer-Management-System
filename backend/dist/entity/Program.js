var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import "reflect-metadata";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
let Program = class Program {
    id;
    programName;
    description;
    startDate;
    endDate;
    status;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Program.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Program.prototype, "programName", void 0);
__decorate([
    Column("text"),
    __metadata("design:type", String)
], Program.prototype, "description", void 0);
__decorate([
    Column(),
    __metadata("design:type", Date)
], Program.prototype, "startDate", void 0);
__decorate([
    Column(),
    __metadata("design:type", Date)
], Program.prototype, "endDate", void 0);
__decorate([
    Column({ type: "enum", enum: ["Active", "Not Active"] }),
    __metadata("design:type", String)
], Program.prototype, "status", void 0);
Program = __decorate([
    Entity()
], Program);
export { Program };
