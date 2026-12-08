import {
  authDestinationTitle,
  continueAsGuestLabel,
  continueWithEmailLabel,
  continueWithGoogleLabel,
  askBeforeToolUseLabel,
  cloudInferenceConsentLabel,
  emailFieldLabel,
  localMemoryLabel,
  passwordFieldLabel,
  productName,
  settingsDestinationTitle,
  syncEnabledLabel,
} from "./branding";

test("names the product", () => {
  expect(productName()).toBe("Frontal");
});

test("names auth and settings handoffs", () => {
  expect(authDestinationTitle()).toBe("Sign in");
  expect(settingsDestinationTitle()).toBe("Settings");
});

test("names auth actions", () => {
  expect(continueWithGoogleLabel()).toBe("Continue with Google");
  expect(continueWithEmailLabel()).toBe("Continue with email");
  expect(continueAsGuestLabel()).toBe("Continue as guest");
  expect(emailFieldLabel()).toBe("Email");
  expect(passwordFieldLabel()).toBe("Password");
});

test("names settings controls", () => {
  expect(localMemoryLabel()).toBe("Local memory");
  expect(askBeforeToolUseLabel()).toBe("Ask before tool use");
  expect(cloudInferenceConsentLabel()).toBe("Cloud inference");
  expect(syncEnabledLabel()).toBe("Cloud sync");
});
