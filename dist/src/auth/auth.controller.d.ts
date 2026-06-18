import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    guestLogin(deviceId: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(user: any, refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(user: any, refreshToken: string): Promise<{
        message: string;
    }>;
    getProfile(user: any): any;
    googleAuth(req: any): Promise<void>;
    googleAuthRedirect(req: any): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
}
