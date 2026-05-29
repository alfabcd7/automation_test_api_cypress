import { AuthService } from "@services/index";
import type { Credentials } from "@models/auth.types";

describe("API Demoblaze - Login", () => {
  let creds: Credentials;

  const password = "TestPass1234";

  before(() => {
    creds = {
      username: `qa_login_${Date.now()}`,
      password,
    };
    AuthService.signup(creds);
  });

  it("CP-API-03: Login exitoso con credenciales correctas", () => {
    AuthService.login(creds).then((response) => {
      cy.captureEvidence("CP-API-03_login_ok", creds, response);

      expect(response.status, "status code").to.eq(200);
      expect(response.body).to.have.property("Auth_token");

      const token = (response.body as { Auth_token: string }).Auth_token;
      expect(token, "token de autenticacion").to.be.a("string").and.not.be.empty;
    });
  });

  it("CP-API-04: Login falla con password incorrecto", () => {
    const wrongCreds: Credentials = {
      username: creds.username,
      password: "passwordIncorrecto",
    };

    AuthService.login(wrongCreds).then((response) => {
      cy.captureEvidence("CP-API-04_login_password_invalido", wrongCreds, response);

      expect(response.status, "status code").to.eq(200);
      expect(response.body).to.have.property("errorMessage");

      const msg = (response.body as { errorMessage: string }).errorMessage;
      expect(msg, "mensaje de error").to.match(/wrong|incorrect|password/i);
    });
  });
});
