export interface User {
	id: number;
	userName: string;
	email: string;
	phoneNumber?: any;
	profileImage:string;
}

export interface MenuAccessList {
	url: string;
	canCrate: boolean;
	canRead: boolean;
	canUpdate: boolean;
	canDelete: boolean;
}

export interface Usermanager {
	token: string;
	user: User;
	menuAccessList: MenuAccessList[];
}

export interface Tokens {
    jwt: string;
    refreshToken: string;
  }