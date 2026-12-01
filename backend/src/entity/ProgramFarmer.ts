import "reflect-metadata";

import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    Index,
    OneToMany,
} from "typeorm";

import { Program } from "./Program.js";
import { Farmer } from "./Farmer.js";
import { Technician } from "./Technician.js";
import { EnrollmentAnswer } from "./EnrollmentAnswer.js";

export enum EnrollmentStatus{
    ACTIVE = "Active",
    COMPLETED = "Completed",
    CANCELLED = "Cancelled"
}

@Entity()
@Index(
    "IDX_program_farmer_active_unique",
    ["program_id", "farmer_id"],
    {
        unique: true,
        where: `"deleted_at" IS NULL`,
    }
)
export class ProgramFarmer {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "integer" })
    program_id!: number;

    @Column({ type: "integer" })
    farmer_id!: number;

    @Column({type: "integer"})
    technician_id! : number;

    @ManyToOne(
        () => Program,
        (program) => program.programFarmers,
        {
            nullable: false,
            onDelete: "CASCADE",
        }
    )
    @JoinColumn({ name: "program_id" })
    program!: Program;

    @ManyToOne(
        () => Farmer,
        (farmer) => farmer.programFarmers,
        {
            nullable: false,
            onDelete: "CASCADE",
        }
    )
    @JoinColumn({ name: "farmer_id" })
    farmer!: Farmer;

    @ManyToOne(
        () => Technician,
        (technician) => technician.programFarmers,
        {
            nullable : true,
            onDelete : "CASCADE"
        }
    )
    @JoinColumn({name : 'technician_id'})
    technician! : Technician

    @Column({type : "date", nullable : true})
    enrollmentDate! : Date

    @Column({type : "enum", enum : EnrollmentStatus, default : EnrollmentStatus.ACTIVE})
    enrollmentStatus! : EnrollmentStatus

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn({
        name: "deleted_at",
        type: "timestamp",
        nullable: true,
    })
    deletedAt!: Date | null;

    @OneToMany(() => EnrollmentAnswer, (enrollmentAnswer) => enrollmentAnswer.programFarmer)
    enrollmentAnswer! : EnrollmentAnswer[]
}