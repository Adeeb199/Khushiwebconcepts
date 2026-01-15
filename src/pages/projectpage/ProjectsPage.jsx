import React from "react";
import Projects from "../../components/Projects/Projects";

const projectsData = [
    {
        id: 1,
        name: "Portfolio Website",
        description: "A modern portfolio website built with React and CSS animations.",
        price: "$50",
        image: "./images/portfolio.PNG"
    },
    {
        id: 2,
        name: "Contact Book App",
        description: "A React app to manage contacts with add, edit, delete features.",
        price: "$70",
        image: "./images/contactbookapp.PNG"
    },
    {
        id: 3,
        name: "Scramble Word Game",
        description: "An interactive word scramble game built with React.",
        price: "$40",
        image: "./images/scramble_game.PNG"
    },
    {
        id: 4,
        name: "E-commerce Store",
        description: "A fully functional e-commerce store with shopping cart and payment integration.",
        price: "$120",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxfDB8MXxyYW5kb218MHx8ZWFzaG9wc3x8fHx8fDE2OTg4MjM1Mzg&ixlib=rb-4.0.3&q=80&w=400"
    },
    {
        id: 5,
        name: "Blog Platform",
        description: "A blogging platform with user authentication and rich text editor.",
        price: "$60",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxfDB8MXxyYW5kb218MHx8YmxvZ3x8fHx8fDE2OTg4MjM1NTQ&ixlib=rb-4.0.3&q=80&w=400"
    },
    {
        id: 6,
        name: "Weather App",
        description: "A real-time weather app fetching data from an external API with geolocation support.",
        price: "$30",
        image: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxfDB8MXxyYW5kb218MHx8d2VhdGhlcnx8fHx8fDE2OTg4MjM1NzA&ixlib=rb-4.0.3&q=80&w=400"
    }
];


const ProjectsPage = () => {
    return (
        <div>
            <Projects projects={projectsData} />
        </div>
    );
};

export default ProjectsPage;
