import React, { FC, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons/faUser';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope';
import { faComments } from '@fortawesome/free-solid-svg-icons/faComments';
import { faTelegramPlane } from '@fortawesome/free-brands-svg-icons/faTelegramPlane';
import { useFormik } from 'formik';
import emailjs from 'emailjs-com';
import s from './Form.module.scss';

export interface FormValues {
    name: string;
    email: string;
    message: string;
}

export interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

const ACTIVE_FIELD = {
    NONE: '',
    NAME: 'name',
    EMAIL: 'email',
    MESSAGE: 'message',
} as const;

type ActiveFieldType = typeof ACTIVE_FIELD[keyof typeof ACTIVE_FIELD];

const SUBMIT_STATUS = {
    IDLE: 'idle',
    SUCCESS: 'success',
    ERROR: 'error',
} as const;

type SubmitStatusType = typeof SUBMIT_STATUS[keyof typeof SUBMIT_STATUS];

export const Form: FC = () => {
    const [activeField, setActiveField] = useState<ActiveFieldType>(ACTIVE_FIELD.NONE);
    const [submitStatus, setSubmitStatus] = useState<SubmitStatusType>(SUBMIT_STATUS.IDLE);
    const [emailjsErrorText, setEmailjsErrorText] = useState<string>('');

    const formik = useFormik<FormValues>({
        initialValues: {
            name: '',
            email: '',
            message: '',
        },
        validate: (values: FormValues) => {
            const errors: FormErrors = {};
            if (!values.name) {
                errors.name = 'Required';
            }
            if (!values.email) {
                errors.email = 'Required';
            } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
                errors.email = 'Invalid email address';
            }
            if (values.message.length === 0) {
                errors.message = 'Enter the message';
            } else if (values.message.length > 300) {
                errors.message = 'Message is too long';
            }
            return errors;
        },
        onSubmit: async (values: FormValues, { resetForm }) => {
            setSubmitStatus(SUBMIT_STATUS.IDLE);
            try {
                const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID || '';
                const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || '';
                const userId = process.env.REACT_APP_EMAILJS_USER_ID || '';

                await emailjs.send(
                    serviceId,
                    templateId,
                    values as unknown as Record<string, unknown>,
                    userId
                );
                setSubmitStatus(SUBMIT_STATUS.SUCCESS);
                resetForm();
            } catch (error: unknown) {
                setSubmitStatus(SUBMIT_STATUS.ERROR);
                const typedError = error as { text?: string; message?: string };
                setEmailjsErrorText(typedError?.text || typedError?.message || 'Unknown error');
            }
        },
    });

    const getIconColor = (fieldName: ActiveFieldType): string =>
        activeField === fieldName ? '#ffb400' : '#ccc';

    return (
        <form className={s.form} noValidate autoComplete="off" onSubmit={formik.handleSubmit}>
            <div className={s.inputField}>
                <FontAwesomeIcon
                    icon={faUser}
                    style={{ color: getIconColor(ACTIVE_FIELD.NAME) }}
                />
                <div className={s.inputContainer}>
                    <input
                        type="text"
                        placeholder="Your Name"
                        aria-label="Your Name"
                        className={s.customInput}
                        onFocus={() => setActiveField(ACTIVE_FIELD.NAME)}
                        onBlur={(e) => {
                            setActiveField(ACTIVE_FIELD.NONE);
                            formik.handleBlur(e);
                        }}
                        onChange={formik.handleChange}
                        value={formik.values.name}
                        name="name"
                    />
                    {formik.touched.name && formik.errors.name && (
                        <div className={s.fieldError}>{formik.errors.name}</div>
                    )}
                </div>
            </div>

            <div className={s.inputField}>
                <FontAwesomeIcon
                    icon={faEnvelope}
                    style={{ color: getIconColor(ACTIVE_FIELD.EMAIL) }}
                />
                <div className={s.inputContainer}>
                    <input
                        type="email"
                        placeholder="Your Email"
                        aria-label="Your Email"
                        className={s.customInput}
                        onFocus={() => setActiveField(ACTIVE_FIELD.EMAIL)}
                        onBlur={(e) => {
                            setActiveField(ACTIVE_FIELD.NONE);
                            formik.handleBlur(e);
                        }}
                        onChange={formik.handleChange}
                        value={formik.values.email}
                        name="email"
                    />
                    {formik.touched.email && formik.errors.email && (
                        <div className={s.fieldError}>{formik.errors.email}</div>
                    )}
                </div>
            </div>

            <div className={s.inputField}>
                <FontAwesomeIcon
                    icon={faComments}
                    style={{ color: getIconColor(ACTIVE_FIELD.MESSAGE) }}
                />
                <div className={s.inputContainer}>
                    <textarea
                        placeholder="Your Comment"
                        aria-label="Your Comment"
                        rows={2}
                        className={s.customTextarea}
                        onFocus={() => setActiveField(ACTIVE_FIELD.MESSAGE)}
                        onBlur={(e) => {
                            setActiveField(ACTIVE_FIELD.NONE);
                            formik.handleBlur(e);
                        }}
                        onChange={formik.handleChange}
                        value={formik.values.message}
                        name="message"
                    />
                    {formik.touched.message && formik.errors.message && (
                        <div className={s.fieldError}>{formik.errors.message}</div>
                    )}
                </div>
            </div>

            {submitStatus === SUBMIT_STATUS.SUCCESS && (
                <div className={s.submitSuccess}>Message sent successfully!</div>
            )}
            {submitStatus === SUBMIT_STATUS.ERROR && (
                <div className={s.submitError}>
                    Something went wrong: {emailjsErrorText || 'Please try again.'}
                </div>
            )}

            <button type="submit" className={s.btn} aria-label="Send message">
                <span>Send message</span>
                <FontAwesomeIcon icon={faTelegramPlane} />
            </button>
        </form>
    );
};
