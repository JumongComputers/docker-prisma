// import { PrismaClientRustErrorArgs } from './../node_modules/@prisma/client-runtime-utils/dist/errors/PrismaClientRustError.d';
import { Injectable } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma';

@Injectable()
export class PrismaService extends PrismaClient {}
