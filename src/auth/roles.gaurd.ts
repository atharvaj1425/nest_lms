import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
// import { ROLES_KEY } from './roles.decorator';
import { ROLES_KEY } from 'src/auth/roles.decorators';
import { Role } from 'src/user/user.types';
import { Dependencies } from '@nestjs/common';

@Injectable()
@Dependencies(Reflector)
export class RolesGuard {
  private readonly reflector: Reflector;

  constructor(reflector: Reflector) {
    this.reflector = reflector;
  }

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true;
    }
    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role: Role) => user.role === role);
  }
}
