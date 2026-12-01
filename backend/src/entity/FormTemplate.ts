import "reflect-metadata";

import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, JoinColumn, OneToOne, OneToMany } from "typeorm";
import { Program } from "./Program.js";
import { FormQuestion } from "./FormQuestion.js";

@Entity()

export class FormTemplate {

    @PrimaryGeneratedColumn()
    id! : number

    @Column({type : "integer"})
    program_id! : number

    @OneToOne(() => Program)
    @JoinColumn({name : "program_id"})
    program! : Program

    @Column({type : "text"})
    name! : string;

    @CreateDateColumn()
    createdAt! : Date;

    @UpdateDateColumn()
    updatedAt! : Date;

    @DeleteDateColumn({
        name : "deletedAt",
        type : "timestamp",
        nullable : true
    })
    deletedAt! : Date | null

    @OneToMany(() => FormQuestion, (formQuestion) => formQuestion.formTemplate)
    formQuestions! : FormQuestion[]
}