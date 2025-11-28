import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
 
 
async function bootstrap() {

  const app = await NestFactory.create(AppModule);
  
  // app.setGlobalPrefix("api/v")
  // app.use(new ValidationPipe({forbidNonWhitelisted:true,}))
  await app.listen(4000);

 
  console.log('Server running on http://localhost:4000');
}
bootstrap();
