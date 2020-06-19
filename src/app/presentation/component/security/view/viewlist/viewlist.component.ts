import { Component, OnInit } from '@angular/core';
import { Views, ViewsVM } from 'src/app/domain/model/view/viewmodel';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { IViewService } from 'src/app/application/iservices/iviewservice/iview.service';
import { IPermissionService } from 'src/app/application/iservices/ipermissionservice/ipermission.service';
import { Router, ActivatedRoute } from '@angular/router';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { ViewcreateComponent } from '../viewcreate/viewcreate.component';

//importing jquery treegrid
import '../../../../common/js/globals';
import '../../../../../../../node_modules/jquery-treegrid/js/jquery.treegrid';
import '../../../../../../../node_modules/jquery-treegrid/js/jquery.cookie';
import '../../../../../../../node_modules/jquery-treegrid/js/jquery.treegrid.bootstrap3';

@Component({
  selector: 'app-viewlist',
  templateUrl: './viewlist.component.html',
  styleUrls: ['./viewlist.component.css']
})
export class ViewlistComponent implements OnInit {
  views:Views[];
  bsModalRef: BsModalRef;
  spinnerName = 'listSpinner';
  constructor(
    private alertify: AlertifyService,
    private viewservice: IViewService,
    private permissionService: IPermissionService,
    private router: Router,
    private route: ActivatedRoute,
    private spinner: SpinnerService,
    private modalService: BsModalService
  ) { }

  ngOnInit(): void {
    this.loadViews();
  }
  
  loadViews() {
    this.spinner.showSpinner(this.spinnerName);
    this.viewservice.getviews().subscribe((data: Views[]) => {
      this.views = data.sort((a,b)=>a.displayOrder > b.displayOrder ? 1 : -1);
      this.initialize();
      console.log(data);
      this.spinner.hideSpinner(this.spinnerName);
    }, error => {
      this.alertify.error('Failed to load views !');
      this.spinner.hideSpinner(this.spinnerName);
    });
  }

  initialize() {     
    (<any>$)( document ).ready(function() {
      (<any>$)('.tree').treegrid({
      'initialState': 'collapsed',
      'saveState': true,
      expanderExpandedClass: 'fa fa-minus',
      expanderCollapsedClass: 'fa fa-plus'
      });
  }); 
  }

  
  createView() {
    this.bsModalRef = this.modalService.show(ViewcreateComponent,  {
      initialState: {
        title: 'Create View',
      },
      backdrop: true,
      ignoreBackdropClick: true,
      class: 'modal-lg'
    });

    this.bsModalRef.content.viewToCreate.subscribe((view: ViewsVM) => {
      const viewToCreate = view;
      console.log(viewToCreate);
      if (viewToCreate) {
        viewToCreate.id = 0;
        this.viewservice.createview(viewToCreate).subscribe((response: any) => {
          if(response.result){
            this.alertify.success(response.message);
            this.loadViews();
          }
          else{
            this.alertify.error(response.message);
          }
         
        }, error => {
          this.alertify.error('Failed to create View!');
          console.log(error);
        });
      }
    });
  }

  editView(views: ViewsVM) {
    debugger;
    this.bsModalRef = this.modalService.show(ViewcreateComponent,  {
      initialState: {
        title: 'Update View',
        views
      },
      backdrop: true,
      ignoreBackdropClick: true,
      class: 'modal-lg'
    });

    this.bsModalRef.content.viewToCreate.subscribe((updatedView: ViewsVM) => {
      const viewToCreate = updatedView;
      if (viewToCreate) {
        this.viewservice.createview(viewToCreate).subscribe((response:any) => {
          if(response.result){
            this.alertify.success(response.message);
            this.loadViews();
            this.notifyChanges(response.result);
          }
          else{
            this.alertify.error(response.message);
          }
          
        }, error => {
          this.alertify.error('Failed to update view!');
          console.log(error);
        });
      }
    });
  }

  deleteView(id: number) {
    this.alertify.confirm('Are you sure you want to delete this item', () => {
      this.spinner.showSpinner(this.spinnerName);
      this.viewservice.deleteView(id).subscribe((response:any) => {
        if(response.result)
        {
          this.alertify.success(response.message);
          this.loadViews();
        }
        else{
          this.alertify.error(response.message);
        }

      }, error => {
        this.alertify.error('Failed to delete view');
        console.log(error);
      });
    });
  }

  notifyChanges(resul: boolean){
    debugger;
    this.permissionService.notifyEvent(resul);
    
  }

}
