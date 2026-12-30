// src/components/Form/Form.tsx
import React, { ChangeEvent, FC, FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faComments, faCheckCircle, faExclamationCircle } from '@fortawesome/free-solid-svg-icons';
import { faTelegramPlane } from '@fortawesome/free-brands-svg-icons/faTelegramPlane';
import { DeliveryResult, EMPTY_VALUES, FormValues, getPendingDelivery, MAX_MESSAGE_LENGTH, normalizeContact, PendingDelivery, startContactDelivery, validateContact } from './contactDelivery';
import { PERSONAL_INFO } from '../../constants/personalInfo';
import s from './Form.module.scss';
export type { FormValues, FormErrors } from './contactDelivery';
type Field = keyof FormValues;
type FormStatus = 'idle' | 'pending' | 'success' | 'error';
const FIELDS: Field[] = ['name', 'email', 'message'];
const ALL_TOUCHED = { name: true, email: true, message: true };
const FAILURE_MESSAGES: Record<Exclude<DeliveryResult, { ok: true }>['kind'], string> = {
    timeout: 'The email service took too long to respond. Delivery could not be confirmed. Your message is still here; you can try again.',
    network: 'A connection problem prevented confirmation. Your message is still here. Check your connection and try again.',
    rate: 'The email service is temporarily busy. Wait a moment before trying again.',
    provider: 'The email service could not send or confirm your message. Your text is still here. Please try again.',
    unconfirmed: 'The email service returned an unexpected response. Delivery could not be confirmed. Your message is still here; you can try again.',
};
export const Form: FC = () => {
    const resumed = useRef(getPendingDelivery());
    const [values, setValues] = useState<FormValues>(resumed.current?.values ?? EMPTY_VALUES);
    const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
    const [activeField, setActiveField] = useState<Field | ''>('');
    const [status, setStatus] = useState<FormStatus>(resumed.current ? 'pending' : 'idle');
    const [failure, setFailure] = useState('');
    const mounted = useRef(true);
    const submitting = useRef(Boolean(resumed.current));
    const statusRef = useRef<HTMLDivElement>(null);
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);
    const errors = validateContact(values);
    const pending = status === 'pending';
    const success = status === 'success';
    const watchDelivery = useCallback((delivery: PendingDelivery): void => {
        void delivery.promise.then((result) => {
            submitting.current = false;
            if (!mounted.current) return;
            if (result.ok) { setValues(EMPTY_VALUES); setTouched({}); setActiveField(''); setFailure(''); setStatus('success'); }
            else { setFailure(FAILURE_MESSAGES[result.kind]); setStatus('error'); }
        });
    }, []);
    useEffect(() => { mounted.current = true; if (resumed.current) watchDelivery(resumed.current); return () => { mounted.current = false; }; }, [watchDelivery]);
    useEffect(() => { if (status === 'success' || status === 'error') statusRef.current?.focus(); }, [status]);
    const updateField = (field: Field) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        if (submitting.current) return;
        const value = event.target.value;
        setValues((current) => ({ ...current, [field]: value }));
        if (status === 'success' || status === 'error') { setFailure(''); setStatus('idle'); }
    };
    const blurField = (field: Field): void => { setActiveField(''); if (!submitting.current && values[field].length > 0) setTouched((current) => ({ ...current, [field]: true })); };
    const fieldError = (field: Field): string | undefined => touched[field] ? errors[field] : undefined;
    const submit = (event: FormEvent<HTMLFormElement>): void => {
        event.preventDefault();
        if (submitting.current || status === 'success') return;
        const normalized = normalizeContact(values);
        const validation = validateContact(normalized);
        const firstInvalid = FIELDS.find((field) => validation[field]);
        if (firstInvalid) {
            setTouched(ALL_TOUCHED); setStatus('idle'); setFailure('');
            ({ name: nameRef, email: emailRef, message: messageRef })[firstInvalid].current?.focus();
            return;
        }
        submitting.current = true; setFailure(''); setStatus('pending'); setTouched({});
        const delivery = startContactDelivery(normalized); setValues(delivery.values); watchDelivery(delivery);
    };
    const errorNode = (field: Field) => fieldError(field) && <div id={`contact-${field}-error`} className={s.fieldError} role="alert">{fieldError(field)}</div>;
    const describedBy = (field: Field): string | undefined => [fieldError(field) ? `contact-${field}-error` : '', field === 'message' ? 'contact-message-hint' : ''].filter(Boolean).join(' ') || undefined;
    const getIconColor = (field: Field): string => activeField === field ? '#b47e00' : '#a6aaab';
    return (
        <form className={s.form} autoComplete="on" noValidate onSubmit={submit} aria-label="Contact form">
            <div className={s.inputField}>
                <FontAwesomeIcon icon={faUser} aria-hidden="true" style={{ color: getIconColor('name') }} />
                <div className={s.inputContainer}>
                    <label htmlFor="contact-name">Your name</label>
                    <input ref={nameRef} id="contact-name" type="text" name="name" placeholder="Your name" autoComplete="name" required className={classNames(s.customInput, { [s.invalid]: fieldError('name') })} onFocus={() => setActiveField('name')} onBlur={() => blurField('name')} onChange={updateField('name')} value={values.name} readOnly={pending} aria-invalid={Boolean(fieldError('name'))} aria-describedby={describedBy('name')} />
                    {errorNode('name')}
                </div>
            </div>
            <div className={s.inputField}>
                <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" style={{ color: getIconColor('email') }} />
                <div className={s.inputContainer}>
                    <label htmlFor="contact-email">Your email</label>
                    <input ref={emailRef} id="contact-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" inputMode="email" required className={classNames(s.customInput, { [s.invalid]: fieldError('email') })} onFocus={() => setActiveField('email')} onBlur={() => blurField('email')} onChange={updateField('email')} value={values.email} readOnly={pending} aria-invalid={Boolean(fieldError('email'))} aria-describedby={describedBy('email')} />
                    {errorNode('email')}
                </div>
            </div>
            <div className={s.inputField}>
                <FontAwesomeIcon icon={faComments} aria-hidden="true" style={{ color: getIconColor('message') }} />
                <div className={s.inputContainer}>
                    <label htmlFor="contact-message">Your message</label>
                    <textarea ref={messageRef} id="contact-message" name="message" placeholder="How can I help?" rows={4} required className={classNames(s.customTextarea, { [s.invalid]: fieldError('message') })} onFocus={() => setActiveField('message')} onBlur={() => blurField('message')} onChange={updateField('message')} value={values.message} readOnly={pending} aria-invalid={Boolean(fieldError('message'))} aria-describedby={describedBy('message')} />
                    <div id="contact-message-hint" className={classNames(s.hint, { [s.overLimit]: values.message.trim().length > MAX_MESSAGE_LENGTH })}>{values.message.trim().length} / {MAX_MESSAGE_LENGTH} characters</div>
                    {errorNode('message')}
                </div>
            </div>
            <button type="submit" className={classNames(s.btn, { [s.sent]: success })} disabled={pending || success} aria-busy={pending} aria-label={pending ? 'Sending message' : success ? 'Message sent' : status === 'error' ? 'Try again' : 'Send message'}>
                {pending ? <><span className={s.spinner} aria-hidden="true" /> <span>Sending…</span></> : success ? <><FontAwesomeIcon icon={faCheckCircle} aria-hidden="true" /> <span>Message sent</span></> : <><span>{status === 'error' ? 'Try again' : 'Send message'}</span> <FontAwesomeIcon icon={faTelegramPlane} aria-hidden="true" /></>}
            </button>
            <div className={s.feedbackSlot} aria-live="polite" aria-atomic="true">
                {pending && <div className={classNames(s.feedback, s.pending)} role="status">Sending your message. Please wait.</div>}
                {success && <div ref={statusRef} tabIndex={-1} className={classNames(s.feedback, s.success)} role="status"><FontAwesomeIcon icon={faCheckCircle} aria-hidden="true" /><span><strong>Message sent successfully!</strong><br />Thank you. You can send another message by typing in the form.</span></div>}
                {status === 'error' && <div ref={statusRef} tabIndex={-1} className={classNames(s.feedback, s.error)} role="alert"><FontAwesomeIcon icon={faExclamationCircle} aria-hidden="true" /><span>{failure} <a href={`mailto:${PERSONAL_INFO.email}`}>Email me directly.</a></span></div>}
            </div>
        </form>
    );
};
