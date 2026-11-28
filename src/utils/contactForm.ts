export interface ContactValues {
    name: string;
    email: string;
    message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mirrors the validation from the original portfolio's js/ui/form.js.
export function validateContactForm(values: ContactValues): ContactErrors {
    const errors: ContactErrors = {};

    if (!values.name.trim()) {
        errors.name = "Please enter your name.";
    }
    if (!values.email.trim()) {
        errors.email = "Please enter your email.";
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
        errors.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) {
        errors.message = "Please enter your message.";
    }

    return errors;
}

// FormSubmit AJAX endpoint; no keys or credentials are used.
export async function sendContactMessage(
    endpoint: string,
    values: ContactValues
): Promise<void> {
    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        // The original portfolio sends only the visitor's three fields.
        // Hidden form inputs are not part of this AJAX payload.
        body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim()
        })
    });

    const result = await response.json();

    if (!response.ok || result.success === "false") {
        throw new Error(
            result.message || `FormSubmit error: ${response.status} ${response.statusText}`
        );
    }
}
