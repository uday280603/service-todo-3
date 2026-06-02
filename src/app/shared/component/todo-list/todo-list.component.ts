import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { TodoService } from '../../service/todo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  getAllTodos!: Itodo[];

  constructor(private _todoService: TodoService , private _matDialog : MatDialog) {}

  ngOnInit(): void {
    this.getAll() 
  }

  getAll() {
    this._todoService.fetchAll().subscribe({
      next: (data) => {
        this.getAllTodos = data;
      },
    });
  }

  onEditTodo(editObj : Itodo){
    this._todoService.emitEditObj(editObj)
    
  }

  onRemove(rId : number){
      let config = new MatDialogConfig();
    config.disableClose = true;
    config.data = `Are you sure to remove the todo with id ${rId}..?`
    let matRef = this._matDialog.open(GetConfirmComponent , config);
    matRef.afterClosed().subscribe(getConfirm =>{
      if(getConfirm){
        this._todoService.onRemove(rId)

      }
    })

  }

  trackByFun(index : number , item : Itodo){
    return item.todoId;
  }
}
