export const passwordRules = [
    { label: "At least 8 characters", test: (p) => p.length >= 8 },
    { label: "One lowercase letter", test: (p) => /\p{Ll}/u.test(p) },
    { label: "One uppercase letter", test: (p) => /\p{Lu}/u.test(p) },
    { label: "One number", test: (p) => /\d/.test(p) },
    { label: "One symbol (! @ # $ % ...)", test: (p) => /[^\p{L}\p{N}\s]/u.test(p) },
];

export const passwordError = (p) => {
    const failed = passwordRules.find((rule) => !rule.test(p));
    return failed ? `Password needs: ${failed.label.toLowerCase()}.` : "";
};