// src/components/MyPortfolio/MyPortfolio.test.tsx
import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MyPortfolio, projects } from './MyPortfolio';
import { BLOCK } from '../../constants/blockIds';

const renderPortfolio = () => render(<MyPortfolio numberOfBlockAfterDelay={BLOCK.PORTFOLIO} setNumberOfActiveBlock={jest.fn()} />);
beforeEach(() => { Element.prototype.scrollIntoView = jest.fn(); });

test('the gallery is compact and all project details and links are available after one action', () => {
    renderPortfolio();
    expect(projects).toHaveLength(6);
    expect(screen.getByText("Here are a few of the projects I've worked on. More are available on request.")).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(screen.queryAllByRole('link')).toHaveLength(0);
    projects.forEach((project) => {
        const card = screen.getByRole('article', { name: project.title });
        expect(within(card).getByRole('button', { name: `Open ${project.title} details` })).toBeVisible();
        expect(within(card).getByText(project.type)).toBeVisible();
        expect(within(card).getByRole('img', { name: project.images[0].caption })).toBeVisible();
        expect(within(card).queryByText(project.summary)).not.toBeInTheDocument();
        project.tech.forEach((tech) => expect(within(card).queryByText(tech)).not.toBeInTheDocument());
        fireEvent.click(within(card).getByRole('button', { name: `Open ${project.title} details` }));
        const detail = screen.getByRole('article', { name: `${project.title} project details` });
        expect(within(detail).getByRole('heading', { name: project.title })).toBeVisible();
        expect(within(detail).getByText(project.summary)).toBeVisible();
        expect(within(detail).getByText(project.description)).toBeVisible();
        project.tech.forEach((tech) => expect(within(detail).getByText(tech)).toBeVisible());
        project.links.forEach((link) => expect(within(detail).getByRole('link', { name: `${link.label} for ${project.title}` })).toHaveAttribute('href', link.href));
        fireEvent.click(within(detail).getByRole('button', { name: 'All projects' }));
    });
    expect(projects.flatMap((project) => project.images)).toHaveLength(20);
    expect(projects.filter((project) => project.images.every(image => image.caption.startsWith('Demo UI')))).toHaveLength(3);
    projects.forEach(project => expect(project.images.length).toBeGreaterThanOrEqual(3));
    expect(projects.flatMap(project => project.images).filter(image => image.mobileSrc)).toHaveLength(11);
});

test('opens the detail and full screenshot gallery, next/previous preserve project links', () => {
    renderPortfolio();
    fireEvent.click(screen.getByRole('button', { name: 'Open Atlanta.ua details' }));
    const detail = screen.getByRole('article', { name: 'Atlanta.ua project details' });
    expect(detail).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    const categories = screen.getByRole('button', { name: 'Public website · advanced filters' });
    fireEvent.click(categories);
    expect(categories).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('link', { name: 'View full-size screenshot' })).toHaveAttribute('href', projects[0].images[2].src);
    expect(screen.getByText('Public website · advanced filters', { selector: 'figcaption' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: 'Soul of Mine' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Visit website for Soul of Mine' })).toHaveAttribute('href', 'https://soul-of-mine.netlify.app/');
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(screen.getByRole('heading', { name: 'Atlanta.ua' })).toBeVisible();
    expect(screen.getByText('Public website · property search', { selector: 'figcaption' })).toBeInTheDocument();
});

test('Escape and All projects restore focus to the corresponding card', () => {
    renderPortfolio();
    fireEvent.click(screen.getByRole('button', { name: 'Open Zen Bot details' }));
    fireEvent.keyDown(screen.getByRole('article', { name: 'Zen Bot project details' }), { key: 'Escape' });
    expect(screen.getByRole('button', { name: 'Open Zen Bot details' })).toHaveFocus();
    fireEvent.click(screen.getByRole('button', { name: 'Open Crypto Alert Bot details' }));
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'All projects' }));
    expect(screen.getByRole('button', { name: 'Open Crypto Alert Bot details' })).toHaveFocus();
});

test('does not hide the button returning to the homepage', () => {
    const go = jest.fn();
    render(<MyPortfolio numberOfBlockAfterDelay={BLOCK.PORTFOLIO} setNumberOfActiveBlock={go} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close Portfolio Section' }));
    expect(go).toHaveBeenCalledWith(BLOCK.HOME);
});
