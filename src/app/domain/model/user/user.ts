export interface User {
    id: number;
    firstName: string;
    lastName: string;
    userName: string;
    email:string;
    phoneNumber:number;
    roleName:string;
    statusName:string;
    status:number;
    role:[];
    isSuperAdmin:boolean;
    isEmailVerified:boolean;

}

export interface UserVM {
    id: number;
    firstName: string;
    lastName: string;
    userName: string;
    email:string;
    password:number;
    confirmPassword:number;
    status:number;
    role:[];
}

export interface PersonalInfo
{
    id: number;
    userId:number;
    firstName: string;
    lastName: string;
    userName: string;
    fatherName:string;
    motherName:string;
    email:string;
    dateOfBirth:Date;
    gender:number;
    phoneNumber:number;
    Nationality:string;
    presentAddress:string;
    permanentAddress:string;
    userPhoto:string;
    userPhotoLocation:string;
    userCoverPhoto:string;
    userCoverPhotoLocation:string;
    idCardPhoto:string;
    idCardPhotoLocation:string; 
} 

export interface UserAcademicInfo{
    id: number;
    degreeName:string;
    boardName:string;
    session:string;
    institute:string;
    subject:string;
    result:string;
}

export interface UserProfessionalInfo{
    id: number;
    userId:number;
    companyName:string;
    companyAddress:string;
    designation:string;
    joiningDate:string;
    endDate:string;
}

export class UserStatusType{
    value:number;
    text:string;
}