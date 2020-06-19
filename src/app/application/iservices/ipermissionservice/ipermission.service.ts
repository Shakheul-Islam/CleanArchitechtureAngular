import { Observable } from 'rxjs';
import { Menu } from 'src/app/domain/model/menu/menu';
import { HttpResponse } from '@angular/common/http';
import { EventEmitter } from '@angular/core';

export abstract class IPermissionService {
    public permissionChanged: EventEmitter<boolean> = new EventEmitter(); ;
    abstract  getAccessViews(Id: string): Observable<HttpResponse<Object>>;
    abstract savePermission(model:any): Observable<object>;
    abstract notifyEvent(result : boolean):void;
}