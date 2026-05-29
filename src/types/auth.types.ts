export interface Credentials {
  username: string;
  password: string;
}

export type SignupRequest = Credentials;
export type LoginRequest = Credentials;

export type ErrorBody = { errorMessage: string };

export type SignupResponseBody = "" | ErrorBody;

export type LoginSuccessBody = { Auth_token: string };
export type LoginResponseBody = LoginSuccessBody | ErrorBody;
