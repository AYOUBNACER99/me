export interface ContactValues {
    name: string;
    email: string;
    message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// These mirror the hidden fields on the existing form. FormSubmit only sees
// the JSON body for AJAX submissions, so they must be sent explicitly.
const FORM_SUBJECT = "New message from portfolio website";
const DISABLE_CAPTCHA = "false";

// GitHub Pages sends only the origin as Referer, which makes FormSubmit treat
// the root domain as a different form. Send the full canonical URL explicitly.
const getFormUrl = () =>
    typeof window === "undefined"
        ? ""
        : `${window.location.origin}${import.meta.env.BASE_URL}`.replace(/\/$/, "") + "/";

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
        body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
            _subject: FORM_SUBJECT,
            _captcha: DISABLE_CAPTCHA,
            _url: getFormUrl()
        })
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            result.message || `FormSubmit error: ${response.status} ${response.statusText}`
        );
    }

    if (result.success !== "true" && result.success !== true) {
        throw new Error(
            result.message || "FormSubmit did not confirm that the message was sent."
        );
    }
}
