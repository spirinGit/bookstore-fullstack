import { UserRequest } from '../models/user';
import randomstring from 'randomstring';

function randomAlphaNumeric(length = 10): string {
	return randomstring.generate({
		length,
		charset: 'alphabetic',
		capitalization: 'lowercase',
	});
}

export function generateUserRequest(overrides: Partial<UserRequest> = {}): UserRequest {
	const seed = randomAlphaNumeric();

	return {
		email: `user-${seed}@gmail.com`,
		password: `secret-${randomAlphaNumeric()}`,
		username: `user_${seed}`,
		first_name: 'Ivan',
		last_name: 'Ivanenko',
		gender: 'male',
		age: '30',
		...overrides,
	};
}
