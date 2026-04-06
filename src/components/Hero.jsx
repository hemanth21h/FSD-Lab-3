import React from 'react';
import { Container, Badge } from 'react-bootstrap';

const Hero = () => {
    return (
        <div id="home" className="bg-light py-5 text-center">
            <Container className="py-5">
                <h1 className="display-4 fw-bold mb-3">
                    Hi, I'm <span className="text-primary">Alex</span>
                </h1>
                <p className="lead mb-4">
                    A dedicated Web Developer specializing in React and modern UI/UX design.
                </p>
                <h4 className="mb-4">
                    <Badge bg="success">Available for freelance</Badge>
                </h4>
            </Container>
        </div>
    );
};

export default Hero;
