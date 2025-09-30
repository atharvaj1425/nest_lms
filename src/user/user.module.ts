import { forwardRef, Module } from '@nestjs/common';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema';
import { UserController } from './user.controller';
import { AuthModule } from 'src/auth/auth.module';
import { RolesGuard } from 'src/auth/roles.gaurd';

@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    forwardRef(() => AuthModule),
  ],
  providers: [UserService, RolesGuard],
  exports: [UserService],
  controllers: [UserController],
})
export class UserModule {}
