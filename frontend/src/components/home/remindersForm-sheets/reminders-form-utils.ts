// ─── Types ───────────────────────────────────────────────────────────────────

export type FormData = {
    name: string;
    email: string;
    phone: string;
};

const Errors = {
    IncompleteForm: 'INCOMPLETE FORM',
    InvalidEmail: 'INVALID EMAIL',
    InvalidPhone: 'INVALID PHONE',
} as const;

type Errors = (typeof Errors)[keyof typeof Errors];

// ─── Constants ───────────────────────────────────────────────────────────────

export const BLANK_FORM: FormData = {
    name: '',
    email: '',
    phone: '',
};

const INCOMPLETE_FORM_ALERT_TEXT = 'Please include your name and at least one contact method.';

const INVALID_EMAIL_ALERT_TEXT = 'Please use a valid email. (Example: email@example.com)';

const INVALID_PHONE_ALERT_TEXT = 'Please use a valid phone number.';

const SEND_SUCCESS_ALERT_TEXT = "Thanks! We'll keep you up to date for The Get Down!";

const SEND_ERROR_ALERT_TEXT =
    'Opps. Something went wrong. Please try again or reach out to us on Facebook, Instagram, or at thetriplestep@gmail.com.';

// ─── Functions ───────────────────────────────────────────────────────────────

function validateForm(formData: FormData) {
    const emailRegex =
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    const phoneRegex = /^\+?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4,6}$/im;
    const hasName = formData.name !== '';
    const hasContact = formData.email !== '' || formData.phone !== '';

    if (!hasName || !hasContact) {
        return Errors.IncompleteForm;
    } else if (!emailRegex.test(String(formData.email).toLowerCase()) && formData.email !== '') {
        return Errors.InvalidEmail;
    } else if (!phoneRegex.test(String(formData.phone).toLowerCase()) && formData.phone !== '') {
        return Errors.InvalidPhone;
    } else {
        return true;
    }
}

function buildPostUrl(params: Record<string, string>): string {
    const baseUrl =
        'https://script.google.com/macros/s/AKfycbz-SW0a3n6-eavnPwWRzF0VhcK9IjdnLE_zrp0GiBecKt3-YczQ3mxA17GQ4vWavNY/exec';
    const queryString = new URLSearchParams(params).toString();
    return `${baseUrl}?${queryString}`;
}

async function sendFormRequest(url: string) {
    try {
        const response = await fetch(url, { method: 'POST' });

        if (!response.ok) {
            alert(SEND_ERROR_ALERT_TEXT);
        } else {
            alert(SEND_SUCCESS_ALERT_TEXT);
        }
    } catch (error) {
        console.log(error);
        alert(SEND_ERROR_ALERT_TEXT);
    }
}

export function validateAndSendForm(formData: FormData, resetForm: (message: FormData) => void) {
    const validationResult: string | boolean = validateForm(formData);

    if (validationResult === Errors.IncompleteForm) {
        alert(INCOMPLETE_FORM_ALERT_TEXT);
    } else if (validationResult === Errors.InvalidEmail) {
        alert(INVALID_EMAIL_ALERT_TEXT);
    } else if (validationResult === Errors.InvalidPhone) {
        alert(INVALID_PHONE_ALERT_TEXT);
    } else if (validationResult) {
        const postUrl = buildPostUrl(formData);
        sendFormRequest(postUrl);
        resetForm(BLANK_FORM);
    }
}
