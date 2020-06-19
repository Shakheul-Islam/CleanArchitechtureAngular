import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { IViewService } from 'src/app/application/iservices/iviewservice/iview.service';
import { SpinnerService } from 'src/app/application/common/spinner/spinner.service';
import { AlertifyService } from 'src/app/application/common/alertifyjs/alertify.service';
import { Select2OptionData } from 'ng-select2';
import { ViewsVM } from 'src/app/domain/model/view/viewmodel';
import { URLType } from 'src/app/application/common/helpers/selecthelper/selectoptionmodel';
import '../../../../common/js/globals';
import '../../../../../../../node_modules/select2/dist/js/select2.full.min';

@Component({
  selector: 'app-viewcreate',
  templateUrl: './viewcreate.component.html',
  styleUrls: ['./viewcreate.component.css'],
})
export class ViewcreateComponent implements OnInit {
  @Output() viewToCreate = new EventEmitter();
  public viewAction: Array<Select2OptionData>;
  public authviewddllist: Array<Select2OptionData>;
  public views: ViewsVM;
  public urlType = URLType;
  viewForm: FormGroup;
  spinnerName = 'createSpinner';
  title: string;
  width: string = '100%';
  childView: string = null;
  parentView: string = null;
  showStatus: boolean = false;
  text: string = '';
  urlForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public bsModalRef: BsModalRef,
    private viewService: IViewService,
    private spinner: SpinnerService,
    private alertify: AlertifyService
  ) {}

  ngOnInit(): void {
    this.loadActionUrl();
    this.loadAuthViewDDLList();
    this.createViewForm();
  }

  loadActionUrl() {
    this.viewService.getActionURL().subscribe(
      (data: any) => {
        this.viewAction = data;
        console.log(data);
      },
      (error) => {
        console.log(error);
      }
    );
  }

  loadAuthViewDDLList() {
    this.viewService.getAuthViewsddllist().subscribe(
      (data: any) => {
        this.authviewddllist = data;
        console.log(data);
      },
      (error) => {
        console.log(error);
      }
    );
  }

  createViewForm() {
    debugger;
    if (this.views) {
      this.viewForm = this.fb.group({
        id: [this.views.id],
        parentId: [this.views.parentId],
        title: [this.views.title, Validators.required],
        url: [this.views.url],
        isMenuItem: [this.views.isMenuItem, Validators.required],
        displayOrder: [this.views.displayOrder],
        iconClass: [this.views.iconClass],
        active: [this.views.active, Validators.required],
        type: [this.views.type, Validators.required],
      });

      console.log(this.viewForm.value);
    } else {
      this.viewForm = this.fb.group({
        id: ['0'],
        parentId: [null],
        title: [null, Validators.required],
        url: [null],
        isMenuItem: [true, Validators.required],
        displayOrder: ['0'],
        iconClass: [null],
        active: [true, Validators.required],
        type: [null, Validators.required],
      });
    }
  }

  onSubmit(): void {
    console.log(this.viewForm.value);
    this.viewToCreate.emit(this.viewForm.value);
    this.bsModalRef.hide();
    this.onClear();
  }
  setMenuItemYes() {
    this.viewForm.get('isMenuItem').setValue(true);
  }
  setMenuItemNo() {
    this.viewForm.get('isMenuItem').setValue(false);
  }
  setActiveYes() {
    this.viewForm.get('active').setValue(true);
  }
  setActiveNo() {
    this.viewForm.get('active').setValue(false);
  }

  public OnChildChange(event: string) {
    console.log('value changed: ' + event);
    this.viewForm.get('url').setValue(event);
  }

  OnParentChange(event: string) {
    console.log(event);
    this.viewForm.get('parentId').setValue(event);
  }

  OnChange(event: any) {
    if (event.target.value > 0) {
      this.viewForm.get('type').setValue(event.target.value);
    }
  }

  onClear(): void {
    this.viewForm.reset();
  }

  ShowField() {
    this.showStatus = true;
  }
  HideField() {
    this.showStatus = false;
    this.text = '';
  }

  AddUrl() {
    debugger;
    if (this.text == '' || this.text == null) {
      this.alertify.error('Url is required');
      return;
    } else {
      this.urlForm = this.fb.group({
        id: ['0'],
        text: [this.text],
      });
      this.viewService.createactionurl(this.urlForm.value).subscribe(
        (response: any) => {
          if (response.result) {
            this.alertify.success(response.message);
            this.loadActionUrl();
            // this.viewAction.push(response.data);
            this.HideField();
          } else {
            this.alertify.error(response.message);
            this.HideField();
          }
        },
        (error) => {
          this.alertify.error('Failed to add url!');
          this.HideField();
        }
      );
    }
  }
}
