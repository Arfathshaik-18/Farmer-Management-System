import "reflect-metadata";

import { Entity, PrimaryGeneratedColumn, Column, OneToMany, DeleteDateColumn, CreateDateColumn, UpdateDateColumn, Index } from "typeorm";
import { ProgramFarmer } from "./ProgramFarmer.js";

export enum FarmerStatus {
    ACTIVE = 'Active',
    INACTIVE = 'InActive',
}

@Entity()

@Index (
    "IDX_farmer_mobileNumber_active_unique",
    ["mobileNumber"],
    {
        unique : true,
        where : '"deletedAt" IS NULL',
    }
)

export class Farmer {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", unique: true })
    farmerId!: string;

    @Column({ type: "varchar" })
    fullName!: string;

    @Column({ type: "varchar"})
    mobileNumber!: string;

    @Column({ type: "text", nullable: true })
    village?: string;

    @Column({ type: "text", nullable: true })
    district?: string;

    @Column({ type: "text", nullable: true })
    state?: string;

    @Column({ type : 'enum', enum : FarmerStatus, default : FarmerStatus.ACTIVE})
    status! : FarmerStatus

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn({
        name : "deletedAt",
        type : "timestamp",
        nullable : true,
    })
    deletedAt?: Date | null;

    @OneToMany(() => ProgramFarmer, (programFarmer) => programFarmer.farmer)
    programFarmers!: ProgramFarmer[]
}