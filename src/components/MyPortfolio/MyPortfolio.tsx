// src/components/MyPortfolio/MyPortfolio.tsx
import React, { FC, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSuitcase, faSignOutAlt, faExternalLinkAlt, faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import s from './MyPortfolio.module.scss';
import { BLOCK, BlockId } from '../../constants/blockIds';
import atlanta from '../../img/projects/atlanta.jpg';
import atlantaListing from '../../img/projects/atlanta-listing.jpg';
import atlantaFilters from '../../img/projects/atlanta-filters.jpg';
import soul from '../../img/projects/soul.jpg';
import soulCollection from '../../img/projects/soul-collection.jpg';
import soulCart from '../../img/projects/soul-cart-detail.jpg';
import clinic from '../../img/projects/clinic.jpg';
import clinicBooking from '../../img/projects/clinic-booking.jpg';
import clinicTreatment from '../../img/projects/clinic-treatment.jpg';
import jobHunter from '../../img/projects/job-hunter.jpg';
import jobHunterMobile from '../../img/projects/job-hunter-mobile.jpg';
import jobHunterVacancy from '../../img/projects/job-hunter-vacancy.jpg';
import jobHunterVacancyMobile from '../../img/projects/job-hunter-vacancy-mobile.jpg';
import jobHunterDigest from '../../img/projects/job-hunter-digest.jpg';
import jobHunterDigestMobile from '../../img/projects/job-hunter-digest-mobile.jpg';
import zen from '../../img/projects/zen.jpg';
import zenMobile from '../../img/projects/zen-mobile.jpg';
import zenSettings from '../../img/projects/zen-settings.jpg';
import zenSettingsMobile from '../../img/projects/zen-settings-mobile.jpg';
import zenPointers from '../../img/projects/zen-pointers.jpg';
import zenPointersMobile from '../../img/projects/zen-pointers-mobile.jpg';
import zenReminders from '../../img/projects/zen-reminders.jpg';
import zenRemindersMobile from '../../img/projects/zen-reminders-mobile.jpg';
import crypto from '../../img/projects/crypto.jpg';
import cryptoMobile from '../../img/projects/crypto-mobile.jpg';
import cryptoCreate from '../../img/projects/crypto-create.jpg';
import cryptoCreateMobile from '../../img/projects/crypto-create-mobile.jpg';
import cryptoAlerts from '../../img/projects/crypto-alerts.jpg';
import cryptoAlertsMobile from '../../img/projects/crypto-alerts-mobile.jpg';
import cryptoTools from '../../img/projects/crypto-tools.jpg';
import cryptoToolsMobile from '../../img/projects/crypto-tools-mobile.jpg';
import atlantaSquare from '../../img/projects/atlanta-square.jpg';
import soulSquare from '../../img/projects/soul-square.jpg';
import clinicSquare from '../../img/projects/clinic-square.jpg';
import jobHunterSquare from '../../img/projects/job-hunter-square.jpg';
import zenSquare from '../../img/projects/zen-square.jpg';
import cryptoSquare from '../../img/projects/crypto-square.jpg';

export interface ProjectItem {
    title: string;
    type: string;
    summary: string;
    description: string;
    tech: string[];
    thumbnail: string;
    images: { src: string; mobileSrc?: string; caption: string }[];
    links: { label: string; href: string }[];
}

export interface MyPortfolioProps {
    numberOfBlockAfterDelay: number;
    setNumberOfActiveBlock: (blockId: BlockId) => void;
}

export const projects: ProjectItem[] = [
    {
        title: 'Atlanta.ua',
        thumbnail: atlantaSquare,
        type: 'Commercial · Frontend',
        summary: 'Real estate platform with property search and regional listings.',
        description: 'Contributed to a team building the public real estate platform: property cards and details, search filters, regional pages, reusable components, forms and REST API integration. The screenshots show the current public site, not the entire scope of my individual contribution.',
        tech: ['React', 'Next.js', 'TypeScript', 'REST API', 'SCSS'],
        images: [{ src: atlanta, caption: 'Public website · property search' }, { src: atlantaListing, caption: 'Public website · listing results' }, { src: atlantaFilters, caption: 'Public website · advanced filters' }],
        links: [{ label: 'Visit website', href: 'https://www.atlanta.ua/uk' }],
    },
    {
        title: 'Soul of Mine',
        thumbnail: soulSquare,
        type: 'Web project · E-commerce',
        summary: 'Perfume storefront with product pages, collection navigation and cart.',
        description: 'A branded storefront with animated product presentation, perfume collections, shopping cart and a checkout/contact form. The published frontend confirms Next.js and React; source code and the checkout backend were not available for verification.',
        tech: ['Next.js', 'React', 'JavaScript', 'CSS'],
        images: [{ src: soul, caption: 'Public website · brand storefront' }, { src: soulCollection, caption: 'Public website · fragrance collection' }, { src: soulCart, caption: 'Public website · sample cart and checkout form (not submitted)' }],
        links: [{ label: 'Visit website', href: 'https://soul-of-mine.netlify.app/' }],
    },
    {
        title: 'AI Job Hunter',
        thumbnail: jobHunterSquare,
        type: 'Personal project · Automation',
        summary: 'Aggregates vacancies from multiple sources and ranks them for a job seeker.',
        description: 'Finds and prioritizes vacancies across job sources. In Telegram, users can browse categories, filter recommendations, open vacancy analyses, save favorites, record feedback, prepare draft cover letters and receive daily shortlists. The pipeline deduplicates, filters and scores jobs with AI. The interface previews reproduce actual bot text and controls with fictional vacancies; they are not live conversations.',
        tech: ['TypeScript', 'Cloudflare Workers', 'D1', 'Telegram Bot API', 'AI APIs'],
        images: [{ src: jobHunter, mobileSrc: jobHunterMobile, caption: 'Demo UI · main menu and vacancy filters' }, { src: jobHunterVacancy, mobileSrc: jobHunterVacancyMobile, caption: 'Demo UI · vacancy analysis and favorites' }, { src: jobHunterDigest, mobileSrc: jobHunterDigestMobile, caption: 'Demo UI · daily shortlist and settings' }],
        links: [{ label: 'View GitHub', href: 'https://github.com/PirialMersus/ai-job-hunter' }],
    },
    {
        title: 'Zen Bot',
        thumbnail: zenSquare,
        type: 'Personal project · Telegram',
        summary: 'A multilingual Telegram bot for habits, reminders and mindfulness.',
        description: 'A mindfulness and habit-building companion with onboarding, random and favorite pointers, search, text/photo/video reminders, interval or exact-time schedules, pause/resume and auto-delete. Users can adjust quiet hours, time zone, one of four languages and birthday reminders. Includes an Express REST API, MongoDB storage and automated tests. Screens are reconstructed from the bot’s real interface with sample data.',
        tech: ['Node.js', 'Telegraf', 'Express', 'MongoDB', 'Vitest'],
        images: [{ src: zen, mobileSrc: zenMobile, caption: 'Demo UI · welcome and onboarding' }, { src: zenSettings, mobileSrc: zenSettingsMobile, caption: 'Demo UI · settings and quiet hours' }, { src: zenPointers, mobileSrc: zenPointersMobile, caption: 'Demo UI · pointers, favorites and language' }, { src: zenReminders, mobileSrc: zenRemindersMobile, caption: 'Demo UI · create and manage reminders' }],
        links: [{ label: 'View GitHub', href: 'https://github.com/PirialMersus/zen-bot' }],
    },
    {
        title: 'Brovchak Dental',
        thumbnail: clinicSquare,
        type: 'Web project · Healthcare',
        summary: 'Responsive dental clinic website with service information and booking forms.',
        description: 'A demonstration website for a dental clinic presenting services, team information and appointment forms with input validation and explicit Telegram contact handoff. It is not a backend appointment-management system.',
        tech: ['Next.js', 'React', 'TypeScript', 'Zod', 'CSS'],
        images: [{ src: clinic, caption: 'Public website · clinic and quick booking' }, { src: clinicTreatment, caption: 'Public website · service category and treatment options' }, { src: clinicBooking, caption: 'Public website · date and time booking form (not submitted)' }],
        links: [{ label: 'Visit website', href: 'https://pirialmersus.github.io/brovchak-clinic/' }, { label: 'View GitHub', href: 'https://github.com/PirialMersus/brovchak-clinic' }],
    },
    {
        title: 'Crypto Alert Bot',
        thumbnail: cryptoSquare,
        type: 'Personal project · Automation',
        summary: 'Personal cryptocurrency alerts, market reports, liquidation-map selection and history.',
        description: 'A Telegram companion for market monitoring: choose a coin and price direction, create alerts with optional stop-loss and notes, manage active alerts and history, access short or full reports and AI analysis, select liquidation maps and configure daily updates. Illustrations reproduce the real menu and formatters with fictional market data, not live prices or investment advice.',
        tech: ['Node.js', 'Telegraf', 'Express', 'MongoDB', 'REST API'],
        images: [{ src: crypto, mobileSrc: cryptoMobile, caption: 'Demo UI · welcome and personal settings' }, { src: cryptoCreate, mobileSrc: cryptoCreateMobile, caption: 'Demo UI · create alert and stop-loss' }, { src: cryptoAlerts, mobileSrc: cryptoAlertsMobile, caption: 'Demo UI · active alerts and market report' }, { src: cryptoTools, mobileSrc: cryptoToolsMobile, caption: 'Demo UI · liquidation map selector and history' }],
        links: [{ label: 'View GitHub', href: 'https://github.com/PirialMersus/crypto-alert-bot' }],
    },
];

const ProjectLinks: FC<{ project: ProjectItem }> = ({ project }) => (
    <div className={s.links}>
        {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} for ${project.title}`}>
                {link.label} <FontAwesomeIcon icon={faExternalLinkAlt} />
            </a>
        ))}
    </div>
);

export const MyPortfolio: FC<MyPortfolioProps> = ({ numberOfBlockAfterDelay, setNumberOfActiveBlock }) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [imageIndex, setImageIndex] = useState<number>(0);
    const selected = activeIndex === null ? null : projects[activeIndex];
    const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const detailRef = useRef<HTMLElement>(null);
    const returnFocus = useRef<number | null>(null);

    useEffect(() => {
        if (activeIndex !== null) {
            detailRef.current?.focus({ preventScroll: true });
        } else if (returnFocus.current !== null) {
            const card = cardRefs.current[returnFocus.current];
            card?.focus({ preventScroll: true });
            card?.scrollIntoView({ block: 'nearest' });
            returnFocus.current = null;
        }
    }, [activeIndex]);

    const navigateToTop = (): void => {
        const section = document.getElementById('portfolio-heading');
        section?.scrollIntoView({ block: 'start' });
    };

    const openProject = (index: number): void => {
        setImageIndex(0);
        setActiveIndex(index);
        navigateToTop();
    };

    const closeProject = (): void => {
        returnFocus.current = activeIndex;
        setActiveIndex(null);
        setImageIndex(0);
    };

    return (
        <div className={classNames(s.container, { [s.visible]: numberOfBlockAfterDelay === BLOCK.PORTFOLIO })} onKeyDown={(event) => { if (event.key === 'Escape' && selected) { event.preventDefault(); closeProject(); } }}>
            <h2 id="portfolio-heading"><span>MY</span> <span>PORTFOLIO</span></h2>
            <div className={s.divideLineBlock}>
                <div className={s.line} />
                <div className={s.letterIcon}><FontAwesomeIcon icon={faSuitcase} /></div>
                <div className={s.line} />
            </div>
            {!selected ? (
                <>
                    <p className={s.galleryIntro}>Here are a few of the projects I&apos;ve worked on. More are available on request.</p>
                    <div className={s.imagesContainer} aria-label="Project gallery">
                    {projects.map((project, index) => (
                        <article className={s.card} key={project.title} aria-label={project.title}>
                            <button ref={(element) => { cardRefs.current[index] = element; }} type="button" className={s.cardButton} onClick={() => openProject(index)} aria-label={`Open ${project.title} details`}>
                                <span className={s.imageWindow}>
                                    <span className={s.flipBox}>
                                        <span className={s.frontFace}>
                                            <img src={project.thumbnail} alt={project.images[0].caption} loading="lazy" />
                                        </span>
                                        <span className={s.backFace} aria-hidden="true">
                                            <span className={s.backPanel}>
                                                <strong>{project.title}</strong>
                                                <span className={s.backLink}>View project <FontAwesomeIcon icon={faArrowRight} /></span>
                                            </span>
                                        </span>
                                    </span>
                                </span>
                                <span className={s.cardCaption}>
                                    <span className={s.cardText}>
                                        <span className={s.cardTitle}>{project.title}</span>
                                        <span className={s.cardType}>{project.type}</span>
                                    </span>
                                    <span className={s.cardArrow} aria-hidden="true"><FontAwesomeIcon icon={faArrowRight} /></span>
                                </span>
                            </button>
                        </article>
                    ))}
                    </div>
                </>
            ) : (
                <article ref={detailRef} tabIndex={-1} aria-label={`${selected.title} project details`} className={s.projectDetail}>
                    <button type="button" className={s.backButton} onClick={closeProject}><FontAwesomeIcon icon={faArrowLeft} /> All projects</button>
                    <div className={s.detailSpread} key={selected.title}>
                        <div className={s.detailHeader}>
                            <div>
                                <p className={s.type}>{selected.type}</p>
                                <h3>{selected.title}</h3>
                            </div>
                            <ProjectLinks project={selected} />
                        </div>
                        <div className={s.screenshotPanel}>
                        <figure className={s.figure} key={`${selected.title}-${imageIndex}`}>
                            <picture>
                                {selected.images[imageIndex].mobileSrc && <source media="(max-width: 700px)" srcSet={selected.images[imageIndex].mobileSrc} />}
                                <img src={selected.images[imageIndex].src} alt={selected.images[imageIndex].caption} />
                            </picture>
                            <figcaption>{selected.images[imageIndex].caption}</figcaption>
                        </figure>
                        <div className={s.screenshotActions}>
                            <span>Screenshot {imageIndex + 1} / {selected.images.length}</span>
                            <a href={selected.images[imageIndex].src} target="_blank" rel="noopener noreferrer" aria-label="View full-size screenshot">View full-size screenshot <FontAwesomeIcon icon={faExternalLinkAlt} /></a>
                        </div>
                        {selected.images.length > 1 && (
                            <div className={s.gallery} aria-label="Project screenshots">
                                {selected.images.map((item, idx) => (
                                    <button key={item.src} type="button" aria-label={item.caption} aria-pressed={idx === imageIndex} className={classNames({ [s.activeThumb]: idx === imageIndex })} onClick={() => setImageIndex(idx)}>
                                        <img src={item.src} alt={item.caption} />
                                        <span>{item.caption.replace(/^(Public website|Demo UI) · /, '')}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                        </div>
                        <div className={s.detailBody}>
                            <p className={s.detailSummary}>{selected.summary}</p>
                            <p>{selected.description}</p>
                            <ul className={s.tech}>{selected.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                        </div>
                    </div>
                    <div className={s.projectNavigation}>
                        <button type="button" disabled={activeIndex === 0} onClick={() => openProject((activeIndex ?? 0) - 1)}><FontAwesomeIcon icon={faArrowLeft} /> Previous</button>
                        <span>{(activeIndex ?? 0) + 1} / {projects.length}</span>
                        <button type="button" disabled={activeIndex === projects.length - 1} onClick={() => openProject((activeIndex ?? 0) + 1)}>Next <FontAwesomeIcon icon={faArrowRight} /></button>
                    </div>
                </article>
            )}
            <button className={s.closeButton} type="button" onClick={() => setNumberOfActiveBlock(BLOCK.HOME)} aria-label="Close Portfolio Section"><FontAwesomeIcon icon={faSignOutAlt} /></button>
        </div>
    );
};
