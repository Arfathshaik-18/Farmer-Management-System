import "reflect-metadata"

import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, Index, CreateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn } from "typeorm"
import { ProgramFarmer } from "./ProgramFarmer.js"
import { FormQuestion } from "./FormQuestion.js"
import { Technician } from "./Technician.js"

@Entity()

@Index(
    "IDX_enrollment_question_active_unique",
    ["programFarmer", "formQuestion"],
    {
        unique: true,
        where: `"deletedAt" IS NULL`,
    }
)

export class EnrollmentAnswer {

    @PrimaryGeneratedColumn({type : "integer"})
    id! : number

    @ManyToOne(
        () => ProgramFarmer,
        (programFarmer) => programFarmer.enrollmentAnswer,
        {
            nullable : true,
            onDelete : "CASCADE"
        }
    )
    @JoinColumn({name : "enrollment_id"})
    programFarmer! : ProgramFarmer

    @ManyToOne(
        () => FormQuestion,
        (formQuestion) => formQuestion.enrollmentAnswer,
        {
            nullable : true,
            onDelete : "CASCADE"
        }
    )
    @JoinColumn({name : "question_id"})
    formQuestion! : FormQuestion

    @Column({type : "jsonb"})
    answer! : any

    @ManyToOne(
        () => Technician,
        (technician) => technician.enrollmentAnswer,
        {
            nullable : true,
            onDelete : "CASCADE"
        }
    )
    @JoinColumn({name : "technician_id"})
    technician! : Technician

    @CreateDateColumn()
    createdAt! : Date

    @UpdateDateColumn()
    updatedAt! : Date

    @DeleteDateColumn({
        name : "deletedAt",
        type : "timestamp",
        nullable : true
    })
    deletedAt! : Date
}