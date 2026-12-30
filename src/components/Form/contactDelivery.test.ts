// src/components/Form/contactDelivery.test.ts
import { CONTACT_TIMEOUT_MS, getPendingDelivery, normalizeContact, startContactDelivery, validateContact } from './contactDelivery';

const valid = { name: 'Test Name', email: 'test+qa@example.technology', message: 'A harmless test.' };
const fakeResponse = (status: number, text: string): Response => ({ status, text: async () => text } as Response);
const mockFetch = jest.fn();
const originalFetch = global.fetch;

beforeEach(() => { global.fetch = mockFetch; mockFetch.mockReset(); });
afterEach(async () => { if (getPendingDelivery()) await getPendingDelivery()?.promise; global.fetch = originalFetch; jest.useRealTimers(); });

test('normalizes all values without changing message interior', () => {
    expect(normalizeContact({ name: '  Тест ', email: ' test@example.com ', message: ' first\n second ' })).toEqual({ name: 'Тест', email: 'test@example.com', message: 'first\n second' });
});
test('requires meaningful non-whitespace values in every field', () => { expect(Object.keys(validateContact({ name: ' ', email: ' ', message: ' \n ' })).sort()).toEqual(['email', 'message', 'name']); });
test('supports plus addresses, modern TLDs and names in other languages', () => { expect(validateContact({ ...valid, name: 'Геннадій' })).toEqual({}); });
test.each(['not-an-email', 'a@b', 'a@@example.com', '.a@example.com', 'a..b@example.com', 'a b@example.com', 'a@-example.com', 'a@example.c', 'a@example..com'])('rejects invalid email %s', (email) => { expect(validateContact({ ...valid, email }).email).toBeTruthy(); });
test('enforces name and message lengths, including exact boundary', () => {
    expect(validateContact({ ...valid, name: 'a'.repeat(100), message: 'b'.repeat(300) })).toEqual({});
    expect(Object.keys(validateContact({ ...valid, name: 'a'.repeat(101), message: 'b'.repeat(301) })).sort()).toEqual(['message', 'name']);
});
test('accepts only a successful provider response and sends normalized template parameters', async () => {
    mockFetch.mockResolvedValue(fakeResponse(200, 'OK'));
    expect(await startContactDelivery({ ...valid, name: ' Test Name ' }).promise).toEqual({ ok: true });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(JSON.parse(mockFetch.mock.calls[0][1].body).template_params).toEqual(valid);
});
test.each([[400, 'OK', 'provider'], [500, 'Internal error', 'provider'], [429, 'Too many requests', 'rate'], [200, 'Unexpected HTML', 'unconfirmed']])('classifies HTTP %s without false success', async (status, body, kind) => {
    mockFetch.mockResolvedValue(fakeResponse(status as number, body as string));
    expect(await startContactDelivery(valid).promise).toEqual({ ok: false, kind });
});
test('does not duplicate an active delivery even if asked twice', async () => {
    let resolve!: (r: Response) => void;
    mockFetch.mockReturnValue(new Promise<Response>((done) => { resolve = done; }));
    const first = startContactDelivery(valid);
    const second = startContactDelivery(valid);
    expect(second).toBe(first);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    resolve(fakeResponse(200, 'OK'));
    expect(await first.promise).toEqual({ ok: true });
    expect(getPendingDelivery()).toBeNull();
});
test('retains retryability on network error', async () => {
    mockFetch.mockRejectedValueOnce(new Error('network')).mockResolvedValueOnce(fakeResponse(200, 'OK'));
    expect(await startContactDelivery(valid).promise).toEqual({ ok: false, kind: 'network' });
    expect(await startContactDelivery(valid).promise).toEqual({ ok: true });
    expect(mockFetch).toHaveBeenCalledTimes(2);
});
test('timeout aborts the request, clears the lock and permits a manual retry', async () => {
    jest.useFakeTimers();
    mockFetch.mockReturnValueOnce(new Promise<Response>(() => {})).mockResolvedValueOnce(fakeResponse(200, 'OK'));
    const active = startContactDelivery(valid);
    const signal = mockFetch.mock.calls[0][1].signal;
    jest.advanceTimersByTime(CONTACT_TIMEOUT_MS);
    expect(await active.promise).toEqual({ ok: false, kind: 'timeout' });
    expect(signal.aborted).toBe(true);
    expect(getPendingDelivery()).toBeNull();
    expect(await startContactDelivery(valid).promise).toEqual({ ok: true });
    expect(mockFetch).toHaveBeenCalledTimes(2);
});
