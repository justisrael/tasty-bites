import { IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  customerId!: string;

  @IsDateString()
  orderDate!: string;

  @IsString()
  menuItem!: string;

  @IsOptional()
  @IsString()
  specialInstructions?: string;

  @IsString()
  paymentMethod!: string;

  @IsOptional()
  @IsDateString()
  nextReservationDate?: string;
}