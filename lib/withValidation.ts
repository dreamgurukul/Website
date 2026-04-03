import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export function withValidation<T, P extends Promise<Record<string, string>>>(
    handler: (req: NextRequest, data: T, params: P) => Promise<NextResponse>,
    schema: z.Schema<T>,
) {
    return async (
        req: NextRequest,
        context: { params: P },
    ): Promise<NextResponse> => {
        try {
            const body = await req.json();
            const data = schema.parse(body);

            return handler(req, data, context.params);
        } catch (err) {
            if (err instanceof z.ZodError) {
                return NextResponse.json(
                    { message: err.message },
                    { status: 400 },
                );
            }

            if (err instanceof Error) {
                return NextResponse.json(
                    { message: err.message },
                    { status: 400 },
                );
            }

            return NextResponse.json(
                { message: "Validation failed" },
                { status: 400 },
            );
        }
    };
}
