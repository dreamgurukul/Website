import { IAbout, IBasicInfo, ICourse, IHero } from "@/types";

export const defaultBasicInfo: IBasicInfo = {
    name: "Dream Gurukul",
    logo: "/images/logo.png",
    slogan: "Your Success is Our Mission",
    whatsapp: "918174996041",
    email: "dreamgurukul1@gmail.com",
    address:
        "Afim Kothi Road, Near Gurudwara G.T Road, Mughalsarai, Chanduali, Uttar Pradesh, India",
    workingHours: "Mon – Sat | 08:00 AM – 08:00 PM",
    socialMedia: {
        facebook: "https://www.facebook.com/dreamgurukul/",
        instagram: "https://www.instagram.com/dream_gurukul",
        twitter: "https://x.com/dream_gurukul",
        youtube: "https://www.youtube.com/@dreamgurukul5211",
    },
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.5463121932917!2d83.10809131079426!3d25.285842977560836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e3b27e23bfcc7%3A0xe718cd3625e3741!2sDREAM%20GURUKUL%20COACHING%20I%20TOP%20%26%20BEST%20IIT-JEE%20I%20NEET%20I%20OLYMPIAD%20I%20ACADEMIC%20CLASSES%20I%20CBSE%20I%20ICSE%20%26%20STATE%20BOARD!5e0!3m2!1sen!2sin!4v1775213254364!5m2!1sen!2sin",
};

export const defaultHeroData: IHero = {
    heading: "Secure Your Seat in the Top Tier",
    subHeading:
        "10 years of quality education. 1500+ trusted stories. One destination for IIT-JEE, NEET, Oympiads and Academic mastery. Start your success story today.",
    images: Array.from({ length: 8 }).map(
        (_, i) => `/images/posters/${i + 1}.jpeg`,
    ),
    isAdmissionOpen: true,
};

export const defaultProcesses = [
    {
        title: "Enrollment",
        desc: "Diagnostic assessment to determine current student standing.",
    },
    {
        title: "Learning",
        desc: "Concept building sessions with our expert faculty members.",
    },
    {
        title: "Testing",
        desc: "Periodic mock exams with detailed AI performance analysis.",
    },
    {
        title: "Success",
        desc: "Final revision modules and strategic exam day preparation.",
    },
];

export const defaultMentorship = {
    title: "Expert Guidance",
    subTitle: "Mentorship",
    description:
        "Every student is unique. Our mentors ensure you get personalized attention for your specific goals, helping you overcome challenges with tailored strategies.",
    image: "/images/mentorship.jpg",
};

export const defaultAchievers = [
    {
        name: "Akash Yadav",
        rank: "NIT Allahabad",
        image: "/images/achievers/akash-yadav.png",
    },
    {
        name: "Parth Jaiswal",
        rank: "IIT-JEE Advance RANK - 3300 \n IIT-BHU",
        image: "/images/achievers/parth-jaiswal.png",
    },
    {
        name: "Abhidyum Tyagi",
        rank: "JEE Advance Rank - 1654",
        image: "/images/achievers/abhidyum-tyagi.png",
    },
    {
        name: "Aditya Gupta",
        rank: "NIT Durgapur",
        image: "/images/achievers/aditya-gupta.png",
    },
    {
        name: "Mukul Gupta",
        rank: "JEE Advance Rank - 4079 \n BITS Pilani",
        image: "/images/achievers/mukul-gupta.png",
    },
    {
        name: "Prakash Singh",
        rank: "GEN- EWS Rank - 633, AIR - 5485, 645/720, GSVM Medical College, Kanpur",
        image: "/images/achievers/prakash-singh.png",
    },
    {
        name: "Sandeep Kumar",
        rank: "NEET- 845 \n Dr. R.M.L Medical College",
        image: "/images/achievers/sandeep-kumar.png",
    },
    {
        name: "Zoya Salim",
        rank: "District Topper \n97.6% in 12th PCB",
        image: "/images/achievers/zoya-salim.png",
    },
    {
        name: "Jahnvi Singh",
        rank: "96% in class 10th",
        image: "/images/achievers/jahnvi-singh.png",
    },
    {
        name: "Naitik Tiwari",
        rank: "96% in class 10th",
        image: "/images/achievers/naitik-tiwari.png",
    },
    {
        name: "Aryan Sinha",
        rank: "95.2% in class 10th",
        image: "/images/achievers/aryan-sinha.png",
    },
    {
        name: "Abhishek Yadav",
        rank: "95% in class 10th",
        image: "/images/achievers/abhishek-yadav.png",
    },
];

export const defaultFaculties = [
    {
        name: "Dr. RK Sharma",
        subject: "Physics HOD",
        experience: "10+ Yrs Exp",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
    },
    {
        name: "Ms. Anjali Rao",
        subject: "Biology Expert",
        experience: "10+ Yrs Exp",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    },
    {
        name: "Er. Vikram Singh",
        subject: "Maths Wizard",
        experience: "12+ Yrs Exp",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    },
];

export const defaultTestimonials = [
    {
        name: "Anjali Chaudhari",
        text: "Dream Gurukul Coaching is one of the best institutes for academic excellence. The teachers are highly knowledgeable, supportive, and focus on concept clarity. Regular tests, doubt sessions, and personal attention help students improve consistently. The study environment is disciplined and motivating. I highly recommend Dream Gurukul Coaching for serious students.",
        image: "/images/testimonials/1.png",
    },
    {
        name: "Prince",
        text: "Coaching is good for jee ,neet,board and also for Olympiad preperation.in this coaching  many year experienced teachers taught physics, chemistry,maths and other subject .in this area this coaching is best for all type of students.",
        image: "/images/testimonials/2.png",
    },
    {
        name: "Abhay Singh",
        text: "Exceptional coaching institute! The faculty is highly knowledgeable and supportive, providing personalized attention to each student. The comprehensive study materials and regular mock tests ensure thorough preparation for exams. I highly recommend this institute for anyone seeking quality coaching.",
        image: "/images/testimonials/3.png",
    },
    {
        name: "Pulkit Goswami",
        text: "Teachers here are highly supportive. They clear all the doubts of their students and provide as much time and input as required. Helped my little brother get good marks and boost up his confidence. Highly recommended",
        image: "/images/testimonials/4.png",
    },
    {
        name: "Anjanesh Singh",
        text: "Teaching techniques and study material is very effective and competitive i think they are providing best career in all over chandauli ,if u want to join any institute any where u must be taken trial classes of dream Gurukul",
        image: "/images/testimonials/5.png",
    },
];

export const defaultFAQ = [
    {
        question: "Which courses are offered at Dream Gurukul?",
        answer: "We provide comprehensive coaching for IIT-JEE (Main & Advanced) (11-12th) and 12th Pass, NEET, and Olympiads. Additionally, we offer Foundation and Pre-foundation courses (Classes 6th–10th) to build strong concepts early, along with dedicated support for regular School Academics.",
    },
    {
        question: "Do you provide demo classes for new students?",
        answer: 'Yes! We want students to feel confident in their choice. We offer 2-3 trial classes so students can experience our teaching methodology, interact with the faculty, and see our "Quality Education" in action before completing the enrollment process.',
    },
    {
        question: 'How does Dream Gurukul ensure "Proven Results"',
        answer: "Since 2015, our mission has been centered on student success. We achieve this through a combination of expert faculty, meticulously designed study material, and a rigorous testing series that mimics actual exam patterns. Our consistent track record over the last 10 years reflects our commitment to excellence.",
    },
    {
        question:
            "What is the batch size and will my child get personal attention?",
        answer: "We believe in quality over quantity. To ensure trusted guidance, we maintain optimized batch sizes that allow our teachers to provide individual attention to every student, addressing their specific doubts and tracking their personal growth through regular feedback.",
    },
    {
        question:
            "How do you keep parents informed about a student's progress?",
        answer: "Trust is the foundation of our center. We maintain transparent communication with parents through regular Performance Reports, attendance alerts, and scheduled Parent-Teacher Meetings (PTMs) to discuss the child’s strengths and areas for improvement.",
    },
    {
        question: "Is the study material included in the course fee?",
        answer: `Yes, it is fully included. At ${defaultBasicInfo.name}, we provide a complete set of professionally curated study materials for every student enrolled in our IIT-JEE, NEET, Foundation, Olympiads and Pre-foundation programs.`,
    },
];

export const defaultAbout: IAbout = {
    title: "Who We Are",
    subtitle: `The ${defaultBasicInfo.name} Story`,
    description:
        'Since its founding in 2015, Dream Gurukul has been a dedicated sanctuary for academic excellence, guiding over 1500+ students toward their professional dreams. We specialize in a holistic educational journey that begins with Pre-foundation and School Academics, evolving into high-intensity coaching for IIT-JEE, NEET and Olympiads. By combining traditional "Gurukul" mentorship with modern competitive strategies, we provide the trusted guidance and quality education necessary to turn hard work into proven results.',
    points: [
        {
            head: "10+ Years Excellence",
            text: "A decade-plus legacy of academic leadership. Providing trusted guidance to scholars since 2015.",
        },
        {
            head: "Expert & Experienced Faculty",
            text: "Learn from seasoned mentors who simplify complex competitive concepts into easy-to-grasp strategies.",
        },
        {
            head: "Comprehensive Study Material",
            text: "Access meticulously researched modules and Daily Practice Problems (DPPs) designed to replace all external books.",
        },
        {
            head: "Regular Testing & Performance Analysis",
            text: "Stay exam-ready with frequent mock tests and detailed analytics that mirror the latest NTA and Board patterns.",
        },
        {
            head: "Personalized Doubt Clearance Sessions",
            text: "Master every topic through dedicated 1-on-1 sessions where no question is too small to be answered.",
        },
        {
            head: "Direct Parent-Teacher Feedback",
            text: "Benefit from a transparent three-way partnership with real-time progress reports and consistent academic accountability.",
        },
    ],
    successRate: "95%",
    image: "/images/about.jpg",
};

export const defaultCourses: ICourse[] = [
    {
        title: "Pre-Foundation",
        description:
            "A comprehensive program designed to build strong fundamentals for school academics and competitive exams.",
        target: "Classes 5th to 10th",
        subjects: [
            "School Curriculum",
            "Competitive Exams (Olympiads)",
            "IMO",
            "NSO",
            "NSE",
            "IOM",
        ],
    },
    {
        title: "Foundation",
        description:
            "Rigorous academic training focusing on board excellence and early preparation for Engineering and Medical entrances.",
        target: "Classes 11th & 12th",
        subjects: [
            "Board Syllabus",
            "IIT-JEE",
            "NEET",
            "Engineering Entrance Prep",
            "Medical Entrance Prep",
        ],
    },
    {
        title: "Target Batch / Dropper Year",
        description:
            "An intensive year-long program dedicated exclusively to cracking top-tier competitive exams with high ranks.",
        target: "12th Pass / Repeaters",
        subjects: ["IIT-JEE", "NEET"],
    },
    {
        title: "Academics",
        description:
            "Subject-specific coaching focused on achieving top scores in school and board examinations.",
        target: "Classes 11th & 12th",
        subjects: [
            "Physics",
            "Chemistry",
            "Mathematics",
            "Biology",
            "Board Exam Specialized Prep",
        ],
    },
];

export const defaultGalleryImages: string[] = Array.from({ length: 46 }).map(
    (_, i) => `/images/gallery/${i + 1}.jpg`,
);
