import { Global, Module } from '@nestjs/common';
import { PrismaUsersService } from './prisma-users.service';
import { PrismaAcademicService } from './prisma-academic.service';
import { PrismaProfilesService } from './prisma-profiles.service';

@Global()
@Module({
    providers: [
        PrismaUsersService,
        PrismaAcademicService,
        PrismaProfilesService,
    ],
    exports: [PrismaUsersService, PrismaAcademicService, PrismaProfilesService],
})
export class PrismaModule { }
