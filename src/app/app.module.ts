import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'src/common/auth/auth.module';
import { UsersModule } from 'src/modules/users/users.module';
import { LifeAreasModule } from 'src/modules/life-areas/life-areas.module';
import { CoreItemsModule } from 'src/modules/core-items/core-items.module';
import { HabitLogsModule } from 'src/modules/habit-logs/habit-logs.module';
import { FilesModule } from 'src/modules/files/files.module';
import { RemindersModule } from 'src/modules/reminders/reminders.module';
import { AnalyticsModule } from 'src/modules/analytics/analytics.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: String(process.env.DB_URL),
      synchronize: true,
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    }),
    AuthModule,
    UsersModule,
    LifeAreasModule,
    CoreItemsModule,
    HabitLogsModule,
    FilesModule,
    RemindersModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
