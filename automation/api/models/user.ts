
export type UserRequest = {
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  gender: 'male'|'female';
  age: string;
  password: string
};

export type UserRsponce = {
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  gender: 'male'|'female';
  age: string;
  role: 'user'|'admin'
};
