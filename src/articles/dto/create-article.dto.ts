import {IsString,
       IsNotEmpty,
       MaxLength,
       IsArray,
       IsInt,
       ArrayNotEmpty,
       IsOptional,
    
    } from 'class-validator';

export class CreateArticleDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsNotEmpty()
    body: string;

    @IsOptional()
    @IsArray()
    @ArrayNotEmpty()
    @IsInt({each: true})
    tagIds?: number[];
    

}    