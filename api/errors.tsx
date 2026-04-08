

export function apiShowError(errorCode?: number) {
    switch (errorCode) {
        case (401):
            return  `HTTP Code ${errorCode} - Authorization Error.`;
        case (404):
            return `HTTP Code ${errorCode} - Not Found.`;
        case (500):
            return `HTTP Code ${errorCode} - Server Error.`;
        case (501):
            return  `HTTP Code ${errorCode} - Type of var incorrect.`;
        default: 
            return 'This is Error without code.';
    }
}