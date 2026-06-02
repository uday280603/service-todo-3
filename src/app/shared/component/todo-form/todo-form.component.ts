import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/Itodo';
import { TodoService } from '../../service/todo.service';
import { SanckbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit {
  isInEditMode: boolean = false;
  editObjToPatch !: Itodo;

  @ViewChild('todoForm') todoForm!: NgForm;
  constructor(
    private _todoService: TodoService,
    private _snackbar: SanckbarService,
  ) {}

  ngOnInit(): void {
    this.getEditObj()
  }

  onAddTodo() {
    if (this.todoForm.valid) {
      let NEWOBJ: Itodo = {
        ...this.todoForm.value,
        todoId: Date.now(),
      };
      this._todoService.newTodo(NEWOBJ).subscribe({
        next: (res) => {
          this._snackbar.openSnackbar(res.msg);
          this.todoForm.reset()
        },
        error: (err) => {
          this._snackbar.openSnackbar(err);
        },
      });
    }
  }


  getEditObj(){
    this._todoService.editObjObs.subscribe({
      next : data =>{
        this.editObjToPatch = data;
        this.todoForm.form.patchValue(data)
        this.isInEditMode = true;
      }
    })

  }

  onUpdate(){
       if (this.todoForm.valid) {
      let UPDATED_OBJ: Itodo = {
        ...this.todoForm.value,
        todoId: this.editObjToPatch.todoId,
      };
      this._todoService.onUpdatetodo(UPDATED_OBJ).subscribe({
        next: (res) => {
          this._snackbar.openSnackbar(res.msg);
          this.todoForm.reset();
          this.isInEditMode = false
        },
        error: (err) => {
          this._snackbar.openSnackbar(err);
        },
      });
    }

  }
}
