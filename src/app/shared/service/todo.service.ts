import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Ires, Itodo } from '../model/Itodo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private editObjSub$: Subject<Itodo> = new Subject<Itodo>();
  editObjObs: Observable<Itodo> = this.editObjSub$.asObservable();
  constructor() {}

  todoArr: Itodo[] = [
    {
      todoId: 1,
      todoItem: 'Learn Angular Services',
      isCompleted: true,
    },
    {
      todoId: 2,
      todoItem: 'Build CRUD Project',
      isCompleted: false,
    },
    {
      todoId: 3,
      todoItem: 'Practice TypeScript',
      isCompleted: true,
    },
  ];

  fetchAll(): Observable<Itodo[]> {
    return of(this.todoArr);
  }

  newTodo(newObj: Itodo): Observable<Ires<Itodo>> {
    this.todoArr.unshift(newObj);
    return of({
      msg: `The todo with id ${newObj.todoId} is Added Successfully...!`,
      data: newObj,
    });
  }

  emitEditObj(ediObj: Itodo) {
    this.editObjSub$.next(ediObj);
  }

  onUpdatetodo(updatedObj: Itodo): Observable<Ires<Itodo>> {
    let GETINDEX = this.todoArr.findIndex(
      (t) => t.todoId === updatedObj.todoId,
    );
    this.todoArr[GETINDEX] = updatedObj;
    return of({
      msg: `The todo with id ${updatedObj.todoId} is updated successfuly...!`,
      data: updatedObj,
    });
  }

  onRemove(removeId: number): Observable<Ires<Itodo>> {
    let GETINDEX = this.todoArr.findIndex((t) => t.todoId === removeId);
    let arr = this.todoArr.splice(GETINDEX, 1);
    return of({
      msg: `The todo with id ${removeId} is Removed Successfully..!`,
      data: arr[0],
    });
  }
}
