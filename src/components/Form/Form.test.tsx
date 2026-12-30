// src/components/Form/Form.test.tsx
import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Form } from './Form';
import { getPendingDelivery } from './contactDelivery';

const mockFetch = jest.fn();
const originalFetch = global.fetch;
const reply = (status: number, body: string): Response => ({ status, text: async () => body } as Response);
const fill = () => {
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: ' Test Name ' } });
    fireEvent.change(screen.getByLabelText('Your email'), { target: { value: 'test+qa@example.technology' } });
    fireEvent.change(screen.getByLabelText('Your message'), { target: { value: ' Hello ' } });
};
beforeEach(() => { global.fetch = mockFetch; mockFetch.mockReset(); });
afterEach(async () => { if (getPendingDelivery()) await getPendingDelivery()?.promise; global.fetch = originalFetch; });

test('no early warnings, invalid submission has labels and focuses first field without network', () => {
    render(<Form />);
    expect(screen.queryByRole('alert')).toBeNull();
    fireEvent.focus(screen.getByLabelText('Your name'));
    fireEvent.blur(screen.getByLabelText('Your name'));
    expect(screen.queryByRole('alert')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
    expect(screen.getAllByRole('alert')).toHaveLength(3);
    expect(screen.getByLabelText('Your name')).toHaveFocus();
    expect(screen.getByLabelText('Your email')).toHaveAttribute('aria-invalid', 'true');
    expect(mockFetch).not.toHaveBeenCalled();
});
test('delayed success immediately prevents repeat submits, resets all fields/errors, and allows intentional new message', async () => {
    let resolve!: (r: Response) => void;
    mockFetch.mockReturnValue(new Promise<Response>((done) => { resolve = done; }));
    render(<Form />); fill();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
    expect(screen.getByRole('button', { name: 'Sending message' })).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('Sending your message');
    expect(screen.getByLabelText('Your message')).toHaveAttribute('readonly');
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    expect(mockFetch).toHaveBeenCalledTimes(1);
    await act(async () => { resolve(reply(200, 'OK')); });
    expect(screen.getByRole('status')).toHaveTextContent('Message sent successfully!');
    expect(screen.getByRole('status')).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Message sent' })).toBeDisabled();
    expect(screen.getByLabelText('Your name')).toHaveValue('');
    expect(screen.getByLabelText('Your email')).toHaveValue('');
    expect(screen.getByLabelText('Your message')).toHaveValue('');
    expect(screen.queryByRole('alert')).toBeNull();
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    expect(mockFetch).toHaveBeenCalledTimes(1);
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Another message' } });
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled();
});
test('API failure preserves message, exposes manual email fallback and retry succeeds', async () => {
    mockFetch.mockResolvedValueOnce(reply(500, 'Forbidden')).mockResolvedValueOnce(reply(200, 'OK'));
    render(<Form />); fill();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('could not send'));
    expect(screen.getByRole('alert')).toHaveFocus();
    expect(screen.getByLabelText('Your message')).toHaveValue('Hello');
    expect(screen.getByRole('link', { name: 'Email me directly.' })).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Message sent successfully!'));
    expect(mockFetch).toHaveBeenCalledTimes(2);
});
test('unmount and re-open during sending retains single in-flight delivery', async () => {
    let resolve!: (r: Response) => void;
    mockFetch.mockReturnValue(new Promise<Response>((done) => { resolve = done; }));
    const first = render(<Form />); fill();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' })); first.unmount();
    render(<Form />);
    expect(screen.getByRole('button', { name: 'Sending message' })).toBeDisabled();
    expect(screen.getByLabelText('Your message')).toHaveValue('Hello');
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));
    expect(mockFetch).toHaveBeenCalledTimes(1);
    await act(async () => { resolve(reply(200, 'OK')); });
    expect(screen.getByRole('status')).toHaveTextContent('Message sent successfully!');
});
