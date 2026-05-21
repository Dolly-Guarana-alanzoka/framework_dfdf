import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreatePostDto {
@IsNotEmpty({ message: 'Title is required' })
@IsString({ message: 'Title must be a string' })
title: string;

@IsNotEmpty({ message: 'Content is required' })
@IsString({ message: 'Content must be a string' })
content: string;

@IsOptional()
@IsBoolean({ message: 'Published must be a boolean' })
published: boolean;

@IsNotEmpty({ message: 'Author ID is required' })
@IsNumber({}, { message: 'Author ID must be a number' })
authorId: number;
}
