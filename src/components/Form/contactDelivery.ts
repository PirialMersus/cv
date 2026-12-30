// src/components/Form/contactDelivery.ts
export interface FormValues { name: string; email: string; message: string; }
export type FormErrors = Partial<Record<keyof FormValues, string>>;
export const CONTACT_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';
export const CONTACT_TIMEOUT_MS = 15000;
export const MAX_MESSAGE_LENGTH = 300;
export const EMPTY_VALUES: FormValues = { name: '', email: '', message: '' };
const EMAILJS_CONFIG = { service_id: process.env.REACT_APP_EMAILJS_SERVICE_ID || '', template_id: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || '', user_id: process.env.REACT_APP_EMAILJS_USER_ID || '' };

export const normalizeContact = (values: FormValues): FormValues => ({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim() });
const isValidEmail = (email: string): boolean => {
    if (email.length > 254 || /\s/.test(email)) return false;
    const parts = email.split('@');
    if (parts.length !== 2) return false;
    const [local, domain] = parts;
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
    if (!/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)) return false;
    const labels = domain.split('.');
    return labels.length >= 2 && labels[labels.length - 1].length >= 2 && labels.every((label) => /^[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i.test(label));
};
export const validateContact = (raw: FormValues): FormErrors => {
    const values = normalizeContact(raw);
    const errors: FormErrors = {};
    if (!values.name) errors.name = 'Please enter your name.';
    else if (values.name.length > 100) errors.name = 'Use no more than 100 characters.';
    if (!values.email) errors.email = 'Please enter your email address.';
    else if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.';
    if (!values.message) errors.message = 'Please enter a message.';
    else if (values.message.length > MAX_MESSAGE_LENGTH) errors.message = 'Use no more than 300 characters.';
    return errors;
};
export type DeliveryResult = { ok: true } | { ok: false; kind: 'timeout' | 'network' | 'rate' | 'provider' | 'unconfirmed' };
export interface PendingDelivery { values: FormValues; promise: Promise<DeliveryResult>; }
let pendingDelivery: PendingDelivery | null = null;
export const getPendingDelivery = (): PendingDelivery | null => pendingDelivery;
const sendContact = async (values: FormValues): Promise<DeliveryResult> => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    const timeout = new Promise<DeliveryResult>((resolve) => {
        timer = setTimeout(() => { controller.abort(); resolve({ ok: false, kind: 'timeout' }); }, CONTACT_TIMEOUT_MS);
    });
    const request = (async (): Promise<DeliveryResult> => {
        try {
            const response = await fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...EMAILJS_CONFIG, template_params: values }), signal: controller.signal });
            if (response.status === 429) return { ok: false, kind: 'rate' };
            if (response.status !== 200) return { ok: false, kind: 'provider' };
            const text = (await response.text()).trim();
            return text === 'OK' || text === '"OK"' ? { ok: true } : { ok: false, kind: 'unconfirmed' };
        } catch { return { ok: false, kind: controller.signal.aborted ? 'timeout' : 'network' }; }
    })();
    try { return await Promise.race([request, timeout]); }
    finally { clearTimeout(timer!); }
};
export const startContactDelivery = (values: FormValues): PendingDelivery => {
    if (pendingDelivery) return pendingDelivery;
    const normalized = normalizeContact(values);
    const delivery: PendingDelivery = { values: normalized, promise: sendContact(normalized) };
    pendingDelivery = delivery;
    void delivery.promise.then(() => { if (pendingDelivery === delivery) pendingDelivery = null; });
    return delivery;
};
