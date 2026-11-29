/**
 * Interface representing a standard API response.
 */
interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: {
        message: string;
        code: string;
    };
    timestamp?: string;
}

/**
 * Creates a success response object.
 */
export const successResponse = <T>(
    data: T,
    message?: string
): ApiResponse<T> => ({
    success: true,
    data,
    message,
});

/**
 * Creates an error response object.
 */
export const errorResponse = (
    message: string,
    code: string
): ApiResponse<null> => ({
    success: false,
    error: {
        message,
        code,
    },
    timestamp: new Date().toISOString(),
});