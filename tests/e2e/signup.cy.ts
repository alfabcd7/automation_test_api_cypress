import { AuthService } from "@services/index";
import type { Credentials } from "@models/auth.types";

describe("API Demoblaze - Signup", () => {
  let creds: Credentials;
  const password = "TestPass1234";

  before(() => {
    creds = {
      username: `qa_signup_${Date.now()}`,
      password,
    };
  });

  it("CP-API-01: Crea un nuevo usuario correctamente", () => {
    AuthService.signup(creds).then((response) => {
      cy.captureEvidence("CP-API-01_signup_nuevo", creds, response);

      expect(response.status, "status code").to.eq(200);

      const body = response.body as unknown;
      const hasErrorMessage =
        typeof body === "object" &&
        body !== null &&
        "errorMessage" in (body as object);
      expect(hasErrorMessage, "no debe haber errorMessage").to.be.false;
    });
  });

  it("CP-API-02: Falla al crear un usuario ya existente", () => {
    AuthService.signup(creds);

    AuthService.signup(creds).then((response) => {
      cy.captureEvidence("CP-API-02_signup_existente", creds, response);

      expect(response.status, "status code").to.eq(200);
      expect(response.body).to.have.property("errorMessage");
      const msg = (response.body as { errorMessage: string }).errorMessage;
      expect(msg, "mensaje de error").to.match(/exist/i);
    });
  });
});
