export interface Views {
	id: number;
	parentId?: any;
	title: string;
	url: string;
	isMenuItem: boolean;
	displayOrder: number;
	iconClass?: any;
	active: boolean;
	type:number;
	childs: any[];
}

export interface ViewsVM {
	id: number;
	parentId?: any;
	title: string;
	url: string;
	isMenuItem: boolean;
	displayOrder: number;
	iconClass?: any;
	active: boolean;
	type:number;
}

export interface ActionURLVM{
    id: number;
    text:string;
}
export interface AuthViewDDLVM{
    id: number;
    name:string;
}