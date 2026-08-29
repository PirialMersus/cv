import React, { FC, useState } from 'react';
import classNames from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
    faAddressCard,
    faBriefcase,
    faCalendar,
    faEdit,
    faFilePdf,
    faGraduationCap,
    faStar,
    faStarHalfAlt,
    faUser,
    faSignOutAlt,
} from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarEmpty } from '@fortawesome/free-regular-svg-icons';
import s from './AboutMe.module.scss';
import cvPdf from '../../doc/Fesenko Gennadii Front.pdf';
import myPhoto from '../../img/myPhoto.jpg';
import { BLOCK, BlockId } from '../../constants/blockIds';
import { PERSONAL_INFO } from '../../constants/personalInfo';

export interface TabButton {
    name: string;
    icon: IconDefinition;
}

export interface SkillItem {
    name: string;
    stars: IconDefinition[];
}

export interface AboutMeProps {
    numberOfBlockAfterDelay: number;
    setNumberOfActiveBlock: (blockId: BlockId) => void;
}

const slideTabButtons: TabButton[] = [
    { name: 'experience', icon: faBriefcase },
    { name: 'education', icon: faGraduationCap },
    { name: 'skills', icon: faStar },
];

const skillsList: SkillItem[] = [
    { name: 'React', stars: [faStar, faStar, faStar, faStarHalfAlt, faStarEmpty] },
    { name: 'JavaScript', stars: [faStar, faStar, faStar, faStarHalfAlt, faStarEmpty] },
    { name: 'TypeScript', stars: [faStar, faStar, faStar, faStar, faStarEmpty] },
    { name: 'Redux, Thunk', stars: [faStar, faStar, faStar, faStar, faStarHalfAlt] },
    { name: 'LESS, SASS, SCSS', stars: [faStar, faStar, faStar, faStar, faStar] },
    { name: 'Git, Github', stars: [faStar, faStar, faStarHalfAlt, faStarEmpty, faStarEmpty] },
    { name: 'Yarn, NPM', stars: [faStar, faStar, faStar, faStar, faStarEmpty] },
    { name: 'Axios, RestApi', stars: [faStar, faStar, faStarHalfAlt, faStarEmpty, faStarEmpty] },
    { name: 'HTML, CSS', stars: [faStar, faStar, faStar, faStar, faStarHalfAlt] },
    { name: 'UnitTesting, TDD', stars: [faStar, faStar, faStarHalfAlt, faStarEmpty, faStarEmpty] },
    { name: 'Formik, Material-UI', stars: [faStar, faStar, faStar, faStar, faStarEmpty] },
    { name: 'Storybook', stars: [faStar, faStar, faStar, faStarEmpty, faStarEmpty] },
];

export const AboutMe: FC<AboutMeProps> = ({ numberOfBlockAfterDelay, setNumberOfActiveBlock }) => {
    const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

    const getSlideClassName = (slideIndex: number): string => {
        if (slideIndex === activeSlideIndex) return `${s.slide} ${s.active}`;
        if (Math.abs(slideIndex - activeSlideIndex) === 1) return `${s.slide} ${s.neutral}`;
        return `${s.slide} ${s.passive}`;
    };

    return (
        <div className={classNames(s.container, { [s.visible]: numberOfBlockAfterDelay === BLOCK.ABOUT })}>
            <h2><span>ABOUT</span> <span>ME</span></h2>
            <div className={s.divideLineBlock}>
                <div className={s.line} />
                <div className={s.letterIcon}>
                    <FontAwesomeIcon icon={faAddressCard} />
                </div>
                <div className={s.line} />
            </div>
            <div className={s.imgPlusPersonalInfosWrap}>
                <div className={s.mainPictureInner}>
                    <img src={myPhoto} alt="Gennadii Fesenko" />
                </div>
                <div className={s.personalInfosBlock}>
                    <div>
                        <FontAwesomeIcon icon={faUser} />
                        <h6>PERSONAL INFOS</h6>
                    </div>
                    <div className={s.myCommonInfo}>
                        <p>{PERSONAL_INFO.summary}</p>
                    </div>
                    <div className={s.exactlyMyInfo}>
                        <ul className={classNames(s.lists, s.list1)}>
                            <li><span className={s.fontWeight_700}>First Name: </span>{PERSONAL_INFO.firstName}</li>
                            <li><span className={s.fontWeight_700}>Last Name: </span>{PERSONAL_INFO.lastName}</li>
                            <li><span className={s.fontWeight_700}>Date of birth: </span>{PERSONAL_INFO.dateOfBirth}</li>
                            <li><span className={s.fontWeight_700}>Nationality: </span>{PERSONAL_INFO.nationality}</li>
                            <li><span className={s.fontWeight_700}>Freelance/remote: </span>{PERSONAL_INFO.freelanceStatus}</li>
                        </ul>
                    </div>
                    <div className={s.exactlyMyInfo}>
                        <ul className={classNames(s.lists, s.list2)}>
                            <li><span className={s.fontWeight_700}>Phone: </span>{PERSONAL_INFO.phone}</li>
                            <li><span className={s.fontWeight_700}>Address: </span>{PERSONAL_INFO.address}</li>
                            <li><span className={s.fontWeight_700}>Email: </span>{PERSONAL_INFO.email}</li>
                            <li><span className={s.fontWeight_700}>Spoken Languages: </span>{PERSONAL_INFO.spokenLanguages}</li>
                            <li><span className={s.fontWeight_700}>Skype: </span>{PERSONAL_INFO.skype}</li>
                        </ul>
                    </div>
                    <a href={cvPdf} className={s.btn} download aria-label="Download CV PDF">
                        Download CV <FontAwesomeIcon icon={faFilePdf} />
                    </a>
                    <a
                        href={PERSONAL_INFO.instagramUrl}
                        className={classNames(s.btn, s.btnBlog, s.fontWeight_700)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram Hobby Profile"
                    >
                        Hobby <FontAwesomeIcon icon={faEdit} />
                    </a>
                </div>
            </div>
            <div className={s.sliderWrap}>
                <div className={s.controlsBlock}>
                    {slideTabButtons.map((button, idx) => (
                        <div
                            className={`${s.controlBtn} ${activeSlideIndex === idx ? s.active : ''}`}
                            onClick={() => setActiveSlideIndex(idx)}
                            key={button.name}
                        >
                            <FontAwesomeIcon icon={button.icon} />
                            <h6>{button.name}</h6>
                        </div>
                    ))}
                </div>

                <div className={s.slidesBlockWrap}>
                    <div className={s.slidesBlock}>
                        <div className={getSlideClassName(0)} onClick={() => setActiveSlideIndex(0)}>
                            <div className={s.resumeCardHeader}>
                                <FontAwesomeIcon icon={faBriefcase} />
                                <h6>Experience</h6>
                            </div>
                            <div className={s.resumeCardBody}>
                                <div className={s.experience}>
                                    <div className={s.resumeContent}>
                                        <h6>WORKING AS A FRONTEND DEVELOPER AT <span>ATLANTA COMPANY</span></h6>
                                        <span className={s.date}>
                                            <FontAwesomeIcon icon={faCalendar} /> <span>2021, august - now</span>
                                        </span>
                                        <p>
                                            I am working with Redux, React/Redux, axios, Material-UI library,
                                            Hooks, TypeScript. Also I am creating Rest API. Refactoring, bug fixing,
                                            migrating to TypeScript, registration and login form creation, custom
                                            components development, jest testing, storybook. JavaScript,
                                            TypeScript, React/Redux, RestAPI. As a result, I am improving my
                                            technical and soft skills
                                        </p>
                                    </div>
                                    <span className={s.separator} />
                                    <div className={s.resumeContent}>
                                        <h6>WORKING AS SMM AND CONTENT MANAGER AT <span>IT COMPANY</span></h6>
                                        <span className={s.date}>
                                            <FontAwesomeIcon icon={faCalendar} /> <span>2020 - 2021</span>
                                        </span>
                                        <p>
                                            - Learned how to work in a team<br />
                                            - Learned how to work with CRM systems<br />
                                            - Studied coding for myself
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={getSlideClassName(1)} onClick={() => setActiveSlideIndex(1)}>
                            <div className={s.resumeCardHeader}>
                                <FontAwesomeIcon icon={faGraduationCap} />
                                <h6>Education</h6>
                            </div>
                            <div className={s.resumeCardBody}>
                                <div className={s.experience}>
                                    <div className={s.resumeContent}>
                                        <h6><span>IT INCUBATOR</span> BACKEND DEVELOPMENT COURSES</h6>
                                        <span className={s.date}>
                                            <FontAwesomeIcon icon={faCalendar} /> <span>2022, April - in process...</span>
                                        </span>
                                        <p>Express, NestJS, Swagger, MongoDB, PostgreSQL, Microservices, RabbitMQ, WebSocket, DevOps basics</p>
                                    </div>
                                    <span className={s.separator} />
                                    <div className={s.resumeContent}>
                                        <h6><span>IT INCUBATOR FRONTEND DEVELOPMENT COURSES</span></h6>
                                        <span className={s.date}>
                                            <FontAwesomeIcon icon={faCalendar} /> <span>2020-2021</span>
                                        </span>
                                        <p>
                                            Props (attributes); ECMAScript; Components; connect; Class Components;
                                            Redux-thunk; State vs Redux; HOC; Methods of lifecycle; babel;
                                            create-react-app; Hooks; Presentational & ContainerComponents;
                                            bind; TypeScript; RestAPI; Vanilla JS; Storybook; Ant Design; Jest;
                                            Snapshot; Testing; MaterialUI
                                        </p>
                                    </div>
                                    <span className={s.separator} />
                                    <div className={s.resumeContent}>
                                        <h6><span>DONETSK NATIONAL TECHNICAL UNIVERSITY</span></h6>
                                        <span className={s.date}>
                                            <FontAwesomeIcon icon={faCalendar} /> <span>2008</span>
                                        </span>
                                        <p>
                                            - Electromechanical Faculty, specialty "Electrical systems and networks<br />
                                            - got a lot of hard and soft skills<br />
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={getSlideClassName(2)} onClick={() => setActiveSlideIndex(2)}>
                            <div className={s.resumeCardHeader}>
                                <FontAwesomeIcon icon={faStar} />
                                <h6>Skills</h6>
                            </div>
                            <div className={s.resumeCardBody}>
                                <div className={s.counterContainer}>
                                    <div className={s.row} id="skills-counter">
                                        {skillsList.map((skill) => (
                                            <div className={s.col} key={skill.name}>
                                                <div className={s.resumeContent}>
                                                    <h6>{skill.name}</h6>
                                                    <p>
                                                        {skill.stars.map((starIcon, starIndex) => (
                                                            <FontAwesomeIcon icon={starIcon} key={starIndex} />
                                                        ))}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={s.closeButton}>
                <FontAwesomeIcon
                    icon={faSignOutAlt}
                    className={s.fontAwesome}
                    onClick={() => setNumberOfActiveBlock(BLOCK.HOME)}
                    aria-label="Close About Me Section"
                />
            </div>
        </div>
    );
};
