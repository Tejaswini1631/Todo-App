
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TodosModule } from './todos/todos.module.js';
import { UsersModule } from './users/users.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Observe monitoring
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'todo-backend',
    }),

    // PostgreSQL database connection
   // PostgreSQL database connection
TypeOrmModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const databaseUrl = configService.get<string>('DATABASE_URL');

    return {
      type: 'postgres' as const,

      ...(databaseUrl
        ? {
            url: databaseUrl,
            ssl: {
              rejectUnauthorized: false,
            },
          }
        : {
           type: 'postgres',
url: configService.getOrThrow<string>('DATABASE_URL'),
ssl: {
  rejectUnauthorized: false,
},
          }),

      autoLoadEntities: true,
      synchronize: true,
    };
  },
}),

    // Application modules
    UsersModule,
    TodosModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
