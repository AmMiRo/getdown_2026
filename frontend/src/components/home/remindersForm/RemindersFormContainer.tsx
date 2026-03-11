import { useState, type ChangeEvent, type MouseEvent } from 'react';
import { type FormData, blankForm } from './fixtures';
import { validateAndSendForm } from './utils';
import RemindersFormView from './RemindersFormView';

function RemindersFormContainer() {
    const [form, setForm] = useState<FormData>(blankForm);

    const hasName: boolean = form.name !== '';
    const hasContact: boolean = form.email !== '' || form.phone !== '';

    const formIsValid: boolean = hasName && hasContact;

    function handleChange(e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e: MouseEvent<HTMLButtonElement>) {
        e.preventDefault();

        validateAndSendForm(form, setForm);
    }

    function handleClear(e: MouseEvent<HTMLButtonElement>) {
        e.preventDefault();

        setForm(blankForm);
    }

    return (
        <RemindersFormView
            form={form}
            formIsValid={formIsValid}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            handleClear={handleClear}
        />
    );
}

export default RemindersFormContainer;
