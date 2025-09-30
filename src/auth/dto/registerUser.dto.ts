import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    fname: string;

    @IsString()
    @IsNotEmpty()
    lname: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;

    @IsString()
    @IsNotEmpty()
    role: string;
}
// A Data Transfer Object (DTO) is a simple object used to transfer data between different parts of an application, especially between the client and server or between layers of an application.

// Uses of DTOs:
// Validation: DTOs are used to validate incoming data (e.g., from HTTP requests) using decorators like @IsString(), @IsEmail(), etc.
// Type Safety: They define the expected structure and types of data, helping catch errors at compile time in TypeScript.
// Decoupling: DTOs decouple the internal data models (like database schemas) from the data exposed to or received from external sources.
// Security: By controlling which fields are exposed or accepted, DTOs help prevent unwanted or sensitive data from being transferred.
// Documentation: DTOs make it easier to document and understand the API contracts.
// In summary:
// DTOs are essential for validating, structuring, and safely transferring data in modern applications, especially in frameworks like NestJS.

