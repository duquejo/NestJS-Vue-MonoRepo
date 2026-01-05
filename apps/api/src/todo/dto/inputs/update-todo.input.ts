import { Field, InputType, Int } from "@nestjs/graphql";
import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from "class-validator";

@InputType()
export class UpdateInput {
    @Field(() => Int, { description: 'The ID of the todo item to update' })
    @IsInt()
    @Min(1)
    id: number;

    @Field(() => String, { description: 'What needs to be done', nullable: true })
    @IsString()
    @MaxLength(20)
    @IsNotEmpty()
    @IsOptional()
    description?: string;

    @Field(() => Boolean, { description: 'Is the task completed?', nullable: true })
    @IsBoolean()
    @IsOptional()
    done?: boolean;
}