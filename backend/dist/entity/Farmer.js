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
let Farmer = class Farmer {
    id;
    farmerId;
    fullName;
    mobileNumber;
    village;
    district;
    state;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Farmer.prototype, "id", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], Farmer.prototype, "farmerId", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Farmer.prototype, "fullName", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], Farmer.prototype, "mobileNumber", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Farmer.prototype, "village", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Farmer.prototype, "district", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Farmer.prototype, "state", void 0);
Farmer = __decorate([
    Entity()
], Farmer);
export { Farmer };
