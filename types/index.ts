export interface IBasicInfo {
    logo: string;
    name: string;
    slogan: string;
    whatsapp: string;
    email: string;
    address: string;
    workingHours: string;
    socialMedia: {
        facebook?: string;
        twitter?: string;
        instagram?: string;
        linkedin?: string;
        youtube?: string;
    };
    mapUrl?: string;
}

export interface IHero {
    heading: string;
    subHeading: string;
    images: string[];
    isAdmissionOpen: boolean;
}

export interface IMentorship {
    title: string;
    subTitle: string;
    description: string;
    image: string;
}

export interface IProcess {
    _id?: string;
    title: string;
    desc: string;
}

export interface IFaq {
    _id?: string;
    question: string;
    answer: string;
}

export interface ITestimonial {
    _id?: string;
    name: string;
    text: string;
    image: string;
}

export interface IAchiever {
    _id?: string;
    name: string;
    rank: string;
    image: string;
    batch?: string;
}

export interface IFaculty {
    _id?: string;
    name: string;
    subject: string;
    experience: string;
    image: string;
}

export interface IContact {
    name: string;
    phone?: string;
    email: string;
    course: string;
    message: string;
}

export interface ICourse {
    _id?: string;
    title: string;
    description: string;
    target?: string;
    subjects: string[];
    duration?: string;
    batchTime?: string;
    fee?: string;
}

export interface IGallery {
    images: string[];
}

export interface IAboutPoint {
    head: string;
    text: string;
}

export interface IAbout {
    _id?: string;
    title: string;
    subtitle: string;
    description: string;
    successRate: string;
    image: string;
    points: IAboutPoint[];
}
