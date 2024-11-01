import { LoginMethodType } from "./user.model";

export interface LoginMethod {
    value: LoginMethodType;
    label: string;
    description: string;
  }