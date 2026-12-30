export interface PersonalInformation {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    nationality: string;
    freelanceStatus: string;
    phone: string;
    phoneRaw: string;
    address: string;
    email: string;
    spokenLanguages: string;
    skype: string;
    telegram: string;
    instagramUrl: string;
    facebookUrl: string;
    linkedinUrl: string;
    githubUrl: string;
    summary: string;
}

export const PERSONAL_INFO: PersonalInformation = {
    firstName: 'Gennadii',
    lastName: 'Fesenko',
    dateOfBirth: '5 october 1985',
    nationality: 'Ukraine',
    freelanceStatus: 'Available',
    phone: '+38 067 399 19 67',
    phoneRaw: '+380673991967',
    address: 'Odessa, Ukraine',
    email: 'pirialmersus@gmail.com',
    spokenLanguages: 'Russian - English',
    skype: 'pirial_mersus',
    telegram: 'pirial_mersus',
    instagramUrl: 'https://www.instagram.com/gennadii_yds/',
    facebookUrl: 'https://www.facebook.com/profile.php?id=100006915912945',
    linkedinUrl: 'https://www.linkedin.com/in/fesenko-gennadii-578b46161/',
    githubUrl: 'https://github.com/PirialMersus',
    summary: 'Frontend developer focused on React, Next.js and TypeScript. Contributed to a production real estate website, and build personal web applications, Telegram bots and automation tools with Node.js, MongoDB and AI APIs.',
};
