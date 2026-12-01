import "reflect-metadata"

import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index, OneToMany, JoinColumn } from "typeorm"
import { ProgramFarmer } from "./ProgramFarmer.js"
import { EnrollmentAnswer } from "./EnrollmentAnswer.js"

export enum TechnicianStatus {
    ACTIVE = "Active",
    INACTIVE = "Inactive"
}

@Entity() 

@Index(
    "IDX_TECHNICIAN_EMAIL_UNIQUE_SET",
    ['email'],
    {
        unique : true,
        where : '"deletedAt" IS NULL',
    }
)

@Index(
    "IDX_TECHNICIAN_PHONE_NUMBER_UNIQUE_SET",
    ['phoneNumber'],
    {
        unique : true,
        where : "'deletedAt' IS NULL",
    }
)

export class Technician {

    @PrimaryGeneratedColumn()
    id! : number

    @Column({type : 'varchar'})
    name! : string

    @Column({type : 'varchar'})
    phoneNumber! : string

    @Column({type : 'varchar'})
    technicianId! : string

    @Column({type : 'varchar'})
    email! : string

    @Column({type : 'text'})
    password! : string

    @Column({type : 'enum', enum : TechnicianStatus, default : TechnicianStatus.ACTIVE})
    status! : TechnicianStatus

    @OneToMany(
        () => ProgramFarmer,
        (programFarmer) => programFarmer.technician,
    )
    programFarmers! : ProgramFarmer[]

    @CreateDateColumn()
    createdAt! : Date

    @UpdateDateColumn()
    updatedAt! : Date

    @DeleteDateColumn({
        name : 'deletedAt',
        type : 'timestamp',
        nullable : true,
    })
    deletedAt! : Date | null

    @OneToMany(() => EnrollmentAnswer, (enrollmentAnswer) => enrollmentAnswer.technician)
    enrollmentAnswer! : EnrollmentAnswer[]
}
