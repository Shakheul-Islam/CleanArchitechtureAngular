export interface AccessPermissionVM {
	viewAccessId: number;
	roleId: number;
	canCreate: boolean;
	canRead: boolean;
	canUpdate: boolean;
	canDelete: boolean;
	authViewId: number;
	title: string;
	displayOrder: number;
	iconClass: string;
	isMenuItem: boolean;
	parentId?: any;
	url: string;
	active: boolean;
	childs: any[];
}

export interface PermissionVM{

	id:number;
	viewId:number;
	type:number;
	title:string;
	roleId:number;
	option:boolean


}