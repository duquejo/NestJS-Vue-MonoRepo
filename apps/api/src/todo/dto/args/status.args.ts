import { ArgsType, Field } from "@nestjs/graphql";
import { IsBoolean, IsOptional } from "class-validator";

@ArgsType()
export class Status {
    @Field(() => Boolean, {
        nullable: true,
        description: 'Filter todos by their completion status'
    })
    @IsBoolean()
    @IsOptional()
    status?: boolean;
}