import React, { FC } from 'react';
import s from './Bigbutton.module.scss';

export interface BigButtonProps {
    firstWord: string;
    secondWord: string;
}

export const BigButton: FC<BigButtonProps> = ({ firstWord, secondWord }) => {
    return (
        <div className={s.bigButtonContainer}>
            <div>
                <span className={s.firstWord} data-text={firstWord}>
                    {firstWord}
                </span>
                &nbsp;
                <span className={s.secondWord} data-text={secondWord}>
                    {secondWord}
                </span>
            </div>
        </div>
    );
};
