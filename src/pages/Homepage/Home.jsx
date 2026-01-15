import "./Home.css";
const Home = () => {
    const introData = [
        "Hello, I'm Adeeb 👋",
        "React JS Developer | Frontend Enthusiast"
    ];

    return (
        <div className="home-page">
            {introData.map((item, index) => (
                <p key={index} className="home-text">{item}</p>
            ))}
        </div>
    );
};

export default Home;
