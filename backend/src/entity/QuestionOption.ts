import "reflect-metadata";

import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, CreateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { FormQuestion } from "./FormQuestion.js";

@Entity()

export class QuestionOption {

    @PrimaryGeneratedColumn()
    id! : number

    @ManyToOne(
        () => FormQuestion,
        (formQuestion) => formQuestion.questionOptions,
        {
            nullable : true,
            onDelete : "CASCADE"
        }
    )
    @JoinColumn({name : "questionId"})
    formQuestion! : FormQuestion

    @ManyToOne(
        () => FormQuestion,
        {
            nullable : true,
            onDelete : "SET NULL"
        }
    )
    @JoinColumn({name : "childQuestionId"})
    childQuestion! : FormQuestion | null;

    @Column({type : "text"})
    option! : string

    @Column({type : "integer"})
    displayOrder! : number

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