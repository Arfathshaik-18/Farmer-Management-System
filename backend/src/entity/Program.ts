import "reflect-metadata";
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, DeleteDateColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToOne } from "typeorm";
import { ProgramFarmer } from "./ProgramFarmer.js";
import { User } from "./User.js";
import { FormTemplate } from "./FormTemplate.js";

@Entity()
export class Program {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "text" })
    programName!: string;


    @Column({ type: "text" })
    description!: string;

    @Column({ type: "date" })
    startDate!: Date;

    @Column({ type: "date" })
    endDate!: Date;

    @Column({ type: "enum", enum: ["Active", "InActive"] })
    status!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @DeleteDateColumn()
    deletedAt?: Date;

    @OneToMany(() => ProgramFarmer, (programFarmer) => programFarmer.program)
    programFarmers!: ProgramFarmer[]

    @ManyToOne(
        () => User,
        {
            nullable : true,
            onDelete : "RESTRICT"
        }
    )
    @JoinColumn({ name: "created_by" })
    createdBy!: User

    @OneToOne(() => FormTemplate, (formTemplate) => formTemplate.program)
    formTemplate! : FormTemplate
}