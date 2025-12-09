import {
    createParamDecorator,
    ExecutionContext,
    InternalServerErrorException,
} from '@nestjs/common';

/**
 * Decorator para extraer los headers raw del request
 * Uso: @RawHeaders() headers: string[]
 */
export const RawHeaders = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {
        const request = ctx.switchToHttp().getRequest();
        const headers = request.rawHeaders;

        if (!headers) {
            throw new InternalServerErrorException('Headers not found in request');
        }

        return headers;
    },
);
