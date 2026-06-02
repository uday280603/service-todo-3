import { isNgContainer } from "@angular/compiler";

export interface Itodo{
    todoId: number;
    todoItem: string;
    isCompleted: boolean;
}

export interface Ires<T>{
    msg : string;
    data : T
}