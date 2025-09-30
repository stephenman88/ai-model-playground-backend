import {Entity, Column, PrimaryGeneratedColumn} from 'typeorm';

@Entity()
export class Session{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    prompt: string;

    @Column()
    createdAt: Date;

    @Column()
    userSessionId: string;
}