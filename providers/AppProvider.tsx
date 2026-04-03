"use client";
import {
    defaultAbout,
    defaultAchievers,
    defaultBasicInfo,
    defaultCourses,
    defaultFaculties,
    defaultFAQ,
    defaultGalleryImages,
    defaultHeroData,
    defaultMentorship,
    defaultProcesses,
    defaultTestimonials,
} from "@/data/data";
import {
    IAbout,
    IAchiever,
    IBasicInfo,
    ICourse,
    IFaculty,
    IFaq,
    IGallery,
    IHero,
    IMentorship,
    IProcess,
    ITestimonial,
} from "@/types";
import { createContext, useContext, useState } from "react";

interface AppContext {
    basicInfo: IBasicInfo;
    setBasicInfo: (basicInfo: IBasicInfo) => void;
    heroData: IHero;
    setHeroData: React.Dispatch<React.SetStateAction<IHero>>;
    faculties: IFaculty[];
    setFaculties: React.Dispatch<React.SetStateAction<IFaculty[]>>;
    processes: IProcess[];
    setProcesses: React.Dispatch<React.SetStateAction<IProcess[]>>;
    mentorship: IMentorship;
    setMentorship: React.Dispatch<React.SetStateAction<IMentorship>>;
    faqs: IFaq[];
    setFaqs: React.Dispatch<React.SetStateAction<IFaq[]>>;
    achievers: IAchiever[];
    setAchievers: React.Dispatch<React.SetStateAction<IAchiever[]>>;
    testimonials: ITestimonial[];
    setTestimonials: React.Dispatch<React.SetStateAction<ITestimonial[]>>;
    courses: ICourse[];
    setCourses: React.Dispatch<React.SetStateAction<ICourse[]>>;
    gallery: IGallery;
    setGallery: React.Dispatch<React.SetStateAction<IGallery>>;
    about: IAbout;
    setAbout: React.Dispatch<React.SetStateAction<IAbout>>;
}

export const AppContext = createContext<AppContext>({
    basicInfo: defaultBasicInfo,
    setBasicInfo: () => {},
    heroData: defaultHeroData,
    setHeroData: () => {},
    faculties: defaultFaculties,
    setFaculties: () => {},
    processes: defaultProcesses,
    setProcesses: () => {},
    mentorship: defaultMentorship,
    setMentorship: () => {},
    faqs: defaultFAQ,
    setFaqs: () => {},
    achievers: defaultAchievers,
    setAchievers: () => {},
    testimonials: defaultTestimonials,
    setTestimonials: () => {},
    courses: [],
    setCourses: () => {},
    gallery: { images: [] },
    setGallery: () => {},
    about: defaultAbout,
    setAbout: () => {},
});

export const useAppContext = () => {
    const context = useContext(AppContext);

    if (!context) {
        throw new Error("useAppContext must be used within a AppProvider");
    }

    return context;
};

const AppProvider = ({ children }: { children: React.ReactNode }) => {
    const [basicInfo, setBasicInfo] = useState<IBasicInfo>(defaultBasicInfo);
    const [heroData, setHeroData] = useState<IHero>(defaultHeroData);
    const [faculties, setFaculties] = useState<IFaculty[]>(defaultFaculties);
    const [processes, setProcesses] = useState<IProcess[]>(defaultProcesses);
    const [mentorship, setMentorship] =
        useState<IMentorship>(defaultMentorship);
    const [achievers, setAchievers] = useState<IAchiever[]>(defaultAchievers);
    const [testimonials, setTestimonials] =
        useState<ITestimonial[]>(defaultTestimonials);
    const [faqs, setFaqs] = useState<IFaq[]>(defaultFAQ);
    const [courses, setCourses] = useState<ICourse[]>(defaultCourses);
    const [gallery, setGallery] = useState<IGallery>({
        images: defaultGalleryImages,
    });
    const [about, setAbout] = useState<IAbout>(defaultAbout);

    return (
        <AppContext.Provider
            value={{
                basicInfo,
                setBasicInfo,
                heroData,
                setHeroData,
                faculties,
                setFaculties,
                processes,
                setProcesses,
                mentorship,
                setMentorship,
                achievers,
                setAchievers,
                testimonials,
                setTestimonials,
                faqs,
                setFaqs,
                courses,
                setCourses,
                gallery,
                setGallery,
                about,
                setAbout,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

export default AppProvider;
