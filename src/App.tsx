import React, { FC, useEffect, useState } from 'react';
import classNames from 'classnames';
import ReactTypingEffect from 'react-typing-effect';
import s from './App.module.scss';
import { BigButton } from './components/BigButton/Bigbutton';
import { AboutMe } from './components/AboutMe/AboutMe';
import { MyPortfolio } from './components/MyPortfolio/MyPortfolio';
import { GetInTouch } from './components/GetInTouch/GetInTouch';
import { BLOCK, BlockId, NAVIGATION_DELAY_MS } from './constants/blockIds';

export const App: FC = () => {
    const [appClassName, setAppClassName] = useState<string>(s.app);

    useEffect(() => {
        setAppClassName(`${s.app} ${s.visible}`);
    }, []);

    const [activeBlockNumber, setActiveBlockNumber] = useState<BlockId>(BLOCK.HOME);
    const [numberOfBlockAfterDelay, setNumberOfBlockAfterDelay] = useState<BlockId>(BLOCK.HOME);

    useEffect(() => {
        const delayTimer = setTimeout(() => {
            setNumberOfBlockAfterDelay(activeBlockNumber);
        }, NAVIGATION_DELAY_MS);

        return () => clearTimeout(delayTimer);
    }, [activeBlockNumber]);

    const firstBlockClass = classNames(s.item, s.topLeft, {
        [s.inactiveItem]: activeBlockNumber !== BLOCK.HOME,
    });
    const secondBlockClass = classNames(s.item, {
        [s.activeItem]: activeBlockNumber === BLOCK.ABOUT,
        [s.inactiveItem]: activeBlockNumber === BLOCK.PORTFOLIO || activeBlockNumber === BLOCK.CONTACT,
    });
    const thirdBlockClass = classNames(s.item, {
        [s.activeItem]: activeBlockNumber === BLOCK.PORTFOLIO,
        [s.inactiveItem]: activeBlockNumber === BLOCK.ABOUT || activeBlockNumber === BLOCK.CONTACT,
    });
    const fourthBlockClass = classNames(s.item, {
        [s.activeItem]: activeBlockNumber === BLOCK.CONTACT,
        [s.inactiveItem]: activeBlockNumber === BLOCK.ABOUT || activeBlockNumber === BLOCK.PORTFOLIO,
    });
    const miniBlockClass = classNames(s.miniBlock, {
        [s.visible]: numberOfBlockAfterDelay === BLOCK.HOME,
    });

    return (
        <div className={appClassName}>
            <div className={s.wrapForAppear} />

            <div className={s.mainPicture} />
            <div className={s.contentColumn}>
                <section className={firstBlockClass}>
                    {activeBlockNumber === BLOCK.HOME && (
                        <div className={miniBlockClass}>
                            <div>
                                <p>HI THERE ! I'M</p>
                                <h2>GENA FESENKO</h2>
                                <div>
                                    <ReactTypingEffect
                                        className={s.typedText}
                                        cursor={' '}
                                        text={['REACT', 'NEXT.JS', 'TYPESCRIPT', 'DEVELOPER']}
                                        eraseDelay={1000}
                                        typingDelay={1000}
                                        speed={50}
                                        eraseSpeed={50}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </section>

                <section className={secondBlockClass}>
                    {activeBlockNumber !== BLOCK.ABOUT && (
                        <div
                            className={miniBlockClass}
                            role="button"
                            tabIndex={0}
                            aria-label="About me"
                            onClick={() => setActiveBlockNumber(BLOCK.ABOUT)}
                            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setActiveBlockNumber(BLOCK.ABOUT); } }}
                        >
                            <BigButton firstWord="ABOUT" secondWord="ME" />
                        </div>
                    )}
                    {activeBlockNumber === BLOCK.ABOUT && (
                        <AboutMe
                            setNumberOfActiveBlock={setActiveBlockNumber}
                            numberOfBlockAfterDelay={numberOfBlockAfterDelay}
                        />
                    )}
                </section>

                <section className={thirdBlockClass}>
                    {activeBlockNumber !== BLOCK.PORTFOLIO && (
                        <div
                            className={miniBlockClass}
                            role="button"
                            tabIndex={0}
                            aria-label="My portfolio"
                            onClick={() => setActiveBlockNumber(BLOCK.PORTFOLIO)}
                            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setActiveBlockNumber(BLOCK.PORTFOLIO); } }}
                        >
                            <BigButton firstWord="MY" secondWord="PORTFOLIO" />
                        </div>
                    )}
                    {activeBlockNumber === BLOCK.PORTFOLIO && (
                        <MyPortfolio
                            setNumberOfActiveBlock={setActiveBlockNumber}
                            numberOfBlockAfterDelay={numberOfBlockAfterDelay}
                        />
                    )}
                </section>

                <section className={fourthBlockClass}>
                    {activeBlockNumber !== BLOCK.CONTACT && (
                        <div
                            className={miniBlockClass}
                            role="button"
                            tabIndex={0}
                            aria-label="Get in touch"
                            onClick={() => setActiveBlockNumber(BLOCK.CONTACT)}
                            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setActiveBlockNumber(BLOCK.CONTACT); } }}
                        >
                            <BigButton firstWord="GET" secondWord="IN TOUCH" />
                        </div>
                    )}
                    {activeBlockNumber === BLOCK.CONTACT && (
                        <GetInTouch
                            setNumberOfActiveBlock={setActiveBlockNumber}
                            numberOfBlockAfterDelay={numberOfBlockAfterDelay}
                        />
                    )}
                </section>
            </div>
        </div>
    );
};

export default App;
