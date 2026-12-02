import {User} from "../../users/user.entity.js";
export type UserResponse = Omit<User, 'password'>;