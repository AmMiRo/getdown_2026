import { useState, type ChangeEvent, type MouseEvent } from 'react';
import { type FormData, BLANK_FORM, validateAndSendForm } from './reminders-form-utils';
import RemindersFormView from './RemindersFormView';

function RemindersFormContainer() {
    const [form, setForm] = useState<FormData>(BLANK_FORM);

    function handleChange(e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e: MouseEvent<HTMLButtonElement>) {
        e.preventDefault();

        validateAndSendForm(form, setForm);
    }

    function handleClear(e: MouseEvent<HTMLButtonElement>) {
        e.preventDefault();

        setForm(BLANK_FORM);
    }

    return (
        <RemindersFormView
            form={form}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            handleClear={handleClear}
        />
    );
}

export default RemindersFormContainer;
