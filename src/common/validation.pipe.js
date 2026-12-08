import { UnprocessableEntityException, ValidationPipe } from '@nestjs/common';

export function validationPipe(dto) {
  return new ValidationPipe({
    expectedType: dto,
    whitelist: true,
    forbidNonWhitelisted: false,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
    exceptionFactory: (validationErrors) => {
      const errors = {};

      validationErrors.forEach((error) => {
        errors[error.property] = Object.values(error.constraints ?? {});
      });

      return new UnprocessableEntityException({
        message: 'Data yang dikirim tidak valid',
        errors,
      });
    },
  });
}
