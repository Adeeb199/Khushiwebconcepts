import "./About.css";

const About = () => {

    const aboutData = [
        "About Me",
        "I am a React JS developer building modern web apps."
    ];

    return (
        <div className="about-page">
            {aboutData.map((item, index) => (
                <p key={index} className="about-text">{item}</p>
            ))}
        </div>
    );
};

export default About;
