import{PrimaryGeneratedColumn, Column, Entity} from 'typeorm';

@Entity()
export class Response{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    sessionId: string;

    @Column()
    promptId: number;

    @Column()
    googleText: string;

    @Column()
    deepseekText: string;
}