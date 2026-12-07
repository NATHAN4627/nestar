import { Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
	public async hashPassword(memberPassword: string): Promise<string> {
		const salt = await bcrypt.genSalt();
		return await bcrypt.hash(memberPassword, salt);
	}

	public async comparePasswords(password: string, hashedPassword: string | undefined): Promise<boolean> {
		if (!hashedPassword) {
			return false;
		}

		return bcrypt.compare(password, hashedPassword);
	}
}
