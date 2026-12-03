import {IsString, IsNotEmpty, MaxLength, IsOptional, IsArray, ArrayNotEmpty, IsInt} from 'class-validator';


export class CreateCommentDto{
    @IsString()
    @IsNotEmpty()
    @MaxLength(5000)
    body:string;
}