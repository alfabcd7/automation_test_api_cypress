import { Endpoints } from "@config/endpoints";
import type {
  SignupRequest,
  SignupResponseBody,
  LoginRequest,
  LoginResponseBody,
} from "@models/auth.types";

export class AuthService {
  static signup(
    body: SignupRequest
  ): Cypress.Chainable<Cypress.Response<SignupResponseBody>> {
    return cy.request<SignupResponseBody>({
      method: "POST",
      url: Endpoints.SIGNUP,
      body,
      failOnStatusCode: false,
      headers: { "Content-Type": "application/json" },
    });
  }

  static login(
    body: LoginRequest
  ): Cypress.Chainable<Cypress.Response<LoginResponseBody>> {
    return cy.request<LoginResponseBody>({
      method: "POST",
      url: Endpoints.LOGIN,
      body,
      failOnStatusCode: false,
      headers: { "Content-Type": "application/json" },
    });
  }
}
