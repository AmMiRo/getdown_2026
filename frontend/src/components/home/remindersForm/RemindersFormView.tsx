import { type ChangeEvent, type MouseEvent } from 'react';
import styled from 'styled-components';
import { type FormData } from './fixtures';
import { Button } from 'components/Button';
import Colors from 'global/colors';
import Fonts from 'global/fonts';
import NeonText from 'components/NeonText';
import recordLogo from 'assets/images/record_logo.png';

interface Props {
    form: FormData;
    handleChange: (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) => void;
    handleSubmit: (e: MouseEvent<HTMLButtonElement>) => void;
    handleClear: (e: MouseEvent<HTMLButtonElement>) => void;
}

function RemindersFormView(props: Props) {
    const { form, handleChange, handleSubmit, handleClear } = props;

    return (
        <RemindersWrapper>
            <RemindersHeader color={Colors.navy}>{HEADING_TEXT}</RemindersHeader>

            <ReminderSubHeadingWrapper>
                <RemindersSubheader>{SUBHEADING_TEXT_1}</RemindersSubheader>
                <RemindersSubheader>{SUBHEADING_TEXT_2}</RemindersSubheader>
            </ReminderSubHeadingWrapper>

            <ReminderForm>
                <ReminderLabel>
                    <ReminderFormText>Your Name</ReminderFormText>
                    <ReminderInput
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder={'Partypants Dancer'}
                    />
                </ReminderLabel>
                <ReminderLabel>
                    <ReminderFormText>Your Email</ReminderFormText>
                    <ReminderInput
                        id="email"
                        name="email"
                        type="text"
                        value={form.email}
                        onChange={handleChange}
                        placeholder={'letsparty@thegetdown.com'}
                    />
                </ReminderLabel>
                <ReminderLabel>
                    <ReminderFormText>Your Phone Number</ReminderFormText>
                    <ReminderFormText style={{ marginTop: '0' }}>
                        {"(if you'd like text notifications)"}
                    </ReminderFormText>
                    <ReminderInput
                        id="phone"
                        name="phone"
                        type="text"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder={'(555) 555-5555'}
                    />
                </ReminderLabel>
                <ReminderButtonWrapper>
                    <StyledFormButton
                        backgroundColor={Colors.white}
                        textColor={Colors.navy}
                        height={40}
                        width={150}
                        onClick={handleClear}
                    >
                        {'CLEAR'}
                    </StyledFormButton>
                    <StyledFormButton
                        backgroundColor={Colors.white}
                        textColor={Colors.navy}
                        height={36}
                        width={150}
                        onClick={handleSubmit}
                    >
                        {'SUBMIT'}
                    </StyledFormButton>
                </ReminderButtonWrapper>
            </ReminderForm>
            <LogoDividerImg src={recordLogo} alt={RECORD_LOGO_ALT_TEXT} />
        </RemindersWrapper>
    );
}

const RemindersWrapper = styled.section`
    align-items: center;
    background-color: ${Colors.white};
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
`;

const RemindersHeader = styled(NeonText)`
    font-family: ${Fonts.chivo};
    font-size: 4rem;
    font-weight: 100;
    margin-top: 3.75rem;
`;

const ReminderSubHeadingWrapper = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-top: 0.5rem;
    max-width: 50rem;
`;

const RemindersSubheader = styled.h2`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    margin-top: 0.5rem;
    text-align: center;
    text-wrap: wrap;
`;

const ReminderForm = styled.form`
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    margin-top: 1rem;
`;

const ReminderLabel = styled.label`
    align-items: flex-start;
    display: flex;
    flex-direction: column;
    width: 80%;
`;

const ReminderFormText = styled.p`
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.4rem;
    margin-top: 0.75rem;
`;

const ReminderInput = styled.input`
    background-color: ${Colors.white};
    border: 1px ${Colors.navy} solid;
    border-radius: 7.5px;
    color: ${Colors.navy};
    font-family: ${Fonts.chivo};
    font-size: 1.6rem;
    line-height: 1.8rem;
    outline: none;
    padding: 0.8rem;
    width: 100%;
`;

const ReminderButtonWrapper = styled.div`
    align-items: center;
    display: flex;
    justify-content: space-around;
    margin: 0.5rem;
    max-width: 80%;
    width: 40rem;
`;

const StyledFormButton = styled(Button)`
    font-size: 1.6rem;
    margin: 1.5rem;
    margin-bottom: 0;
`;

const LogoDividerImg = styled.img`
    height: 4rem;
    margin: 0;
    transform: translateY(50%);
`;

const HEADING_TEXT = 'GET REMINDERS';

const SUBHEADING_TEXT_1 =
    'JUST FOR THE BIG STUFF LIKE THE FLASH SALE, REGISTRATION DEADLINES, AND KNOW-BEFORE-YOU GO COMMS';

const SUBHEADING_TEXT_2 = '(1-3 COMMS PER MONTH)';

const RECORD_LOGO_ALT_TEXT = 'Neon Record';

export default RemindersFormView;
