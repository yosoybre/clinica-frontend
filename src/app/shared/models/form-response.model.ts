export interface FormResponse {
    status: boolean;
    message?: string;
    data?: {_id: string, [key:string]: any};
}