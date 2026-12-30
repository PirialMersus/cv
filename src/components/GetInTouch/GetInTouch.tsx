import React, { FC } from 'react';
import classNames from 'classnames';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelopeOpen } from '@fortawesome/free-solid-svg-icons/faEnvelopeOpen';
import { faSignOutAlt } from '@fortawesome/free-solid-svg-icons/faSignOutAlt';
import { faPhone } from '@fortawesome/free-solid-svg-icons/faPhone';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope';
import { faTelegramPlane } from '@fortawesome/free-brands-svg-icons/faTelegramPlane';
import { faHome } from '@fortawesome/free-solid-svg-icons/faHome';
import { faFacebookF } from '@fortawesome/free-brands-svg-icons/faFacebookF';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import githubIcon from '../../img/github.svg';
import s from './GetInTouch.module.scss';
import { Form } from '../Form/Form';
import { BLOCK, BlockId } from '../../constants/blockIds';
import { PERSONAL_INFO } from '../../constants/personalInfo';

export interface GetInTouchProps {
    numberOfBlockAfterDelay: number;
    setNumberOfActiveBlock: (blockId: BlockId) => void;
}

export const GetInTouch: FC<GetInTouchProps> = ({ numberOfBlockAfterDelay, setNumberOfActiveBlock }) => {
    return (
        <div className={classNames(s.container, { [s.visible]: numberOfBlockAfterDelay === BLOCK.CONTACT })}>
            <div className={s.divideLineBlock}>
                <div className={s.line} />
                <div className={s.letterIcon}>
                    <FontAwesomeIcon icon={faEnvelopeOpen} />
                </div>
                <div className={s.line} />
            </div>

            <div className={s.contentRow}>
                <div className={s.leftSide}>
                    <h6>PHONE</h6>
                    <span><FontAwesomeIcon icon={faPhone} /><a href={`tel:${PERSONAL_INFO.phoneRaw}`}>{PERSONAL_INFO.phoneRaw}</a></span>
                    <h6>EMAIL</h6>
                    <span><FontAwesomeIcon icon={faEnvelope} /><a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a></span>
                    <h6>TELEGRAM</h6>
                    <span><FontAwesomeIcon icon={faTelegramPlane} /><a href={`https://t.me/${PERSONAL_INFO.telegram}`} target="_blank" rel="noopener noreferrer">@{PERSONAL_INFO.telegram}</a></span>
                    <h6>ADDRESS</h6>
                    <span><FontAwesomeIcon icon={faHome} />{PERSONAL_INFO.address}</span>
                    <h6>SOCIAL PROFILES</h6>
                    <ul className={s.socialNetworks}>
                        <li>
                            <a
                                href={PERSONAL_INFO.facebookUrl}
                                className={s.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook Profile"
                            >
                                <FontAwesomeIcon icon={faFacebookF} />
                            </a>
                        </li>
                        <li>
                            <a
                                href={PERSONAL_INFO.linkedinUrl}
                                className={s.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn Profile"
                            >
                                <FontAwesomeIcon icon={faLinkedinIn} />
                            </a>
                        </li>
                        <li>
                            <a
                                href={PERSONAL_INFO.githubUrl}
                                className={s.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub Profile"
                            >
                                <img src={githubIcon} alt="github" />
                            </a>
                        </li>
                    </ul>
                </div>
                <div className={s.rightSide}>
                    <h6>Feel free to drop me a line</h6>
                    <div className={s.text}>
                        <p className={s.text}>
                            If you have any suggestion, project or even you want to say Hello.. Please fill out the form
                            below and I will reply you shortly.
                        </p>
                    </div>
                    <Form />
                </div>
            </div>

            <div className={s.closeButton}>
                <FontAwesomeIcon
                    icon={faSignOutAlt}
                    onClick={() => setNumberOfActiveBlock(BLOCK.HOME)}
                    aria-label="Close Contact Section"
                />
            </div>
        </div>
    );
};
