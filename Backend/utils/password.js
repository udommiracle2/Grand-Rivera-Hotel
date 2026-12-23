// Returns an error message, or null if the password is acceptable
export function passwordProblem(password) {
    if (typeof password !== "string" || password.length < 8)
        return "Password must be at least 8 characters.";
    if (password.length > 72)
        return "Password must be 72 characters or fewer.";
    if (!/\p{Ll}/u.test(password))
        return "Password must include a lowercase letter.";
    if (!/\p{Lu}/u.test(password))
        return "Password must include an uppercase letter.";
    if (!/\d/.test(password))
        return "Password must include a number.";
    if (!/[^\p{L}\p{N}\s]/u.test(password))
        return "Password must include a symbol, such as ! @ # $ %.";
    return null;
}