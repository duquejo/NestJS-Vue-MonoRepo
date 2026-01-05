import { Field, Int, ObjectType } from "@nestjs/graphql";

@ObjectType({ description: 'Todo quick aggregations' })
export class Aggregations {
    @Field(() => Int, { description: 'Total number of todos' })
    total: number;

    @Field(() => Int, { description: 'Number of pending todos' })
    pending: number;

    @Field(() => Int, { description: 'Number of completed todos' })
    completed: number;

    @Field(() => Int, { deprecationReason: 'Use total instead' })
    totalCompletedTodos: number;
}