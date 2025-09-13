import {Module} from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import {AppController} from './app.controller';
import {AppService} from './app.service';
import { UserModule } from './user/user.module';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'mysql',
            host: 'localhost',
            port: 3306,
            username: 'root',            // 👈 change if needed
            password: '12341234',   // 👈 put your MySQL password here
            database: 'school_management_db',
            autoLoadEntities: true,      // automatically pick up all entities
            synchronize: true,           // auto-create tables in dev
        }),
        UserModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {
}
