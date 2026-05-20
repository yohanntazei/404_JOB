// // components/carousel.jsx (home selector / carousel)
import { forwardRef, useRef, useImperativeHandle } from "react";

const categoriesData = {
    Software: [
        { id: 1, title: 'Front-End Developer', desc: 'Handles the visual interface and user experience on the web.', img: '/frontend-card.png' },
        { id: 2, title: 'Back-End Developer', desc: 'Manages the logic, servers and databases "behind the scenes".', img: '/backend-card.png' },
        { id: 3, title: 'Mobile Developer', desc: '#', img: '/mobile-card.png' },
        { id: 4, title: 'Full-Stack Developer', desc: '#', img: '/full-card.png' },
        { id: 5, title: 'QA Engineer', desc: '#', img: '/qa-card.png' }
    ],
    Data: [
        { id: 6, title: 'Data Scientist', desc: '#', img: '/data-scientist-card.png' },
        { id: 7, title: 'Data Engineer', desc: 'Builds the "pipelines" that allow data to be collected and stored properly.', img: '/data-engineer-card.png' },
        { id: 8, title: 'Data Analyst', desc: '#', img: '/data-analyst-card.png' },
        { id: 9, title: 'ML Engineer', desc: 'Designs and deploys algorithms that enable computer systems to learn and improve autonomously from data.', img: '/ml-engineer-card.png' },
        { id: 10, title: 'Data Manager', desc: 'Ensuring the quality, security and governance of data throughout its lifecycle within the company.', img: '/data-manager-card.png' }
    ],
    Cybersecurity: [
        { id: 11, title: 'Pentester', desc: 'Legally infiltrates systems to find vulnerabilities before cybercriminals do.', img: '/pentester-card.png' },
        { id: 12, title: 'Cybersecurity Consultant', desc: '#', img: '/cyber-consultant.png' },
        { id: 13, title: 'Chief Information Security Officer', desc: '#', img: '/CISO-card.png' },
        { id: 14, title: 'Digital Forensics Analyst', desc: '#', img: '/forencis-analyst-card.png' },
        { id: 15, title: 'SOC Analyst', desc: '#', img: '/soc-analyst.png' }
    ],
    Cloud: [
        { id: 16, title: 'Cloud Engineer', desc: 'Manages the deployment and optimization of services on AWS, Azure, or Google Cloud.', img: '/cloud-engineer.png' },
        { id: 17, title: 'DevOps', desc: 'Bridges the gap between development and operations to automate software release.', img: '/devops-card.png' },
        { id: 18, title: 'Systems and Network Administrator', desc: 'Ensures the proper functioning of the equipment and internal connections.', img: '/sys-admin-card.png' },
        { id: 19, title: 'Cloud Solutions Architect', desc: '#', img: '/cloud-architecte-card.png' },
        { id: 20, title: 'Site Reliability Engineer', desc: 'Ensures high availability and scalability of systems through software engineering.', img: '/sre-card.png' }
    ],
    AI: [
        { id: 21, title: 'NLP Engineer', desc: '#', img: '/nlp-engineer-card.png' },
        { id: 22, title: 'Computer Vision Engineer', desc: '#', img: '/computer-vision-card.png' },
        { id: 23, title: 'Prompt Engineer', desc: 'Optimizes queries for generative AI models to obtain the most accurate results.', img: '/prompt-engineer-card.png' },
        { id: 24, title: 'AI Ethicist', desc: '#', img: '/ai-ethicist-card.png' },
        { id: 25, title: 'Conversational AI Developer', desc: 'Creates intelligent voice or text interfaces for customer interaction.', img: '/chat-ai-card.png' }
    ]
};

const Carousel = forwardRef(({ category }, ref) => {
    const items = categoriesData[category] || [];
    const scrollRef = useRef(null);

    useImperativeHandle(ref, () => ({
        scrollLeft: () => {
            scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
        },
        scrollRight: () => {
            scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
        }
    }));

    return (
        <div style={{ marginTop: '0', position: 'relative' }}>
            <div ref={scrollRef} style={{
                display: 'flex',
                overflowY: 'hidden',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                gap: '56px',
                padding: '0',
                scrollbarWidth: 'none',
            }}>
                {items.map(item => (

                    <img
                        key={item.id}
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '14px',
                            marginBottom: '0',
                            cursor: 'pointer'
                        }}
                    />
                ))}
            </div>
        </div>
    );
});

export default Carousel;