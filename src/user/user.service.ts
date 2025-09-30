import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { loginDto } from 'src/auth/dto/loginUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { error } from 'console';
import bcrypt from 'bcrypt';


@Injectable()
export class UserService {
    // use of constructor to inject the user model
    constructor(@InjectModel(User.name) private userModel: Model<User>) {}

    async createUser(registerUserDTO: RegisterDto) {
        try{
            return await this.userModel.create({
            fname: registerUserDTO.fname,
            lname: registerUserDTO.lname,
            email: registerUserDTO.email,
            password: registerUserDTO.password, 
            role: registerUserDTO.role,
            });
        }catch(error){
            const DUPLICATE_KEY_ERROR_CODE = 11000;
            if(error.code === DUPLICATE_KEY_ERROR_CODE){   // === means strict equality (also checks type)
                throw new ConflictException('Email already exists');
            }
        }   
        throw error; 
    }

    async findUser(loginUserDTO: loginDto) {
        try{
            // const decoded_password = bcrypt.hashSync(loginUserDTO.password, 10); // hashing the password to compare with the hashed password in DB
            const user = await this.userModel.findOne({ email: loginUserDTO.email });
            if(!user){
                throw new ConflictException('User not found');
            }
            const isPasswordMatching = await bcrypt.compare(loginUserDTO.password, user.password);
            if(!isPasswordMatching){
                throw new ConflictException('Invalid credentials');
            }
            return user;
        }   
        catch(error){
            if(error instanceof ConflictException){
                throw error;
            }   
        }
        throw error;
    }


    async findUserById(id: string) {
        const user = await this.userModel.findOne({ _id: id });
        if (!user) {
            throw new ConflictException('User not found');
        }
        return { ...user, password: undefined }; // Exclude password from the returned user object  
        // ... is the spread operator which copies all properties of user object to a new object
    }
}
