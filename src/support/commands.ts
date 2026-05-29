/// <reference types="cypress" />

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      captureEvidence(
        caseId: string,
        request: unknown,
        response: Cypress.Response<unknown>
      ): Chainable<void>;
    }
  }
}

Cypress.Commands.add(
  "captureEvidence",
  (caseId: string, request: unknown, response: Cypress.Response<unknown>) => {
    const evidence = {
      caseId,
      timestamp: new Date().toISOString(),
      request: {
        method: response.allRequestResponses?.[0]?.["Request Method"] ?? "POST",
        url: response.allRequestResponses?.[0]?.["Request URL"] ?? "",
        body: request,
      },
      response: {
        status: response.status,
        statusText: response.statusText,
        duration: response.duration,
        headers: response.headers,
        body: response.body,
      },
    };

    cy.log(`${caseId} - Entrada: ${JSON.stringify(request)}`);
    cy.log(`${caseId} - Salida (${response.status}): ${JSON.stringify(response.body)}`);

    cy.writeFile(`evidence/${caseId}.json`, JSON.stringify(evidence, null, 2));
  }
);

export { };
