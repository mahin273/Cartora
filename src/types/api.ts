export type ErrorCode = 
|"VALIDATION_ERROR"
|"NOT_FOUND"
|"MALFORMED_JSON"
|"INTERNAL_ERROR"

export interface AppErrorBody {
code:ErrorCode,
message:string,
details?:string[]
}

export interface AppErrorResponse{
    error: AppErrorBody;
}

export interface ApiSuccessResponse<T> {
  data: T;
}

export interface CursorMeta{
    limit:number,
    nextCursor:string|null,
    hasMore: boolean
}

export interface PaginatedResponse<T>{
    data:T[],
    meta:CursorMeta
}