import {User} from "../user.entity.js";
export type UserResponse = Omit<User, 'password'>;