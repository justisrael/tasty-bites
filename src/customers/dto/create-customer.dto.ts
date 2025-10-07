import { IsEmail, IsNotEmpty, IsPhoneNumber } from 'class-validator';

export class CreateCustomerDto {
 

  @IsNotEmpty()
  firstName!: string;

  @IsNotEmpty()
  surname!: string;

  middleName?: string;

  @IsNotEmpty()
  dateOfBirth!: string;

  @IsNotEmpty()
  homeAddress!: string;

  @IsNotEmpty()
  dateOfRegistration!: string;

}

