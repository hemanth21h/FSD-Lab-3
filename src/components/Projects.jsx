import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const projectData = [
    { id: 1, title: 'E-commerce App', description: 'A full-stack React application with payment integration.', img: 'https://picsum.photos/id/1/300/200' },
    { id: 2, title: 'Dashboard UI', description: 'An analytical dashboard with real-time data visualiztion.', img: 'https://picsum.photos/id/2/300/200' },
    { id: 3, title: 'Portfolio Site', description: 'A modern, responsive portfolio for a creative agency.', img: 'https://picsum.photos/id/3/300/200' },
    { id: 4, title: 'Chat Application', description: 'A real-time messaging app built with Socket.io.', img: 'https://picsum.photos/id/4/300/200' },
    { id: 5, title: 'Weather App', description: 'A forecasting app using a publicly available weather API.', img: 'https://picsum.photos/id/5/300/200' },
    { id: 6, title: 'Task Manager', description: 'A drag-and-drop task management tool with local storage.', img: 'https://picsum.photos/id/6/300/200' },
];

const Projects = () => {
    return (
        <Container id="projects" className="py-5">
            <h2 className="text-center mb-5 display-5 fw-bold">My Projects</h2>
            <Row className="g-4">
                {projectData.map((project) => (
                    <Col key={project.id} xs={12} md={6} lg={4}>
                        <Card className="h-100 project-card shadow-sm border-0">
                            <Card.Img variant="top" src={project.img} alt={project.title} style={{ height: '200px', objectFit: 'cover' }} />
                            <Card.Body>
                                <Card.Title className="fw-bold">{project.title}</Card.Title>
                                <Card.Text className="text-muted">{project.description}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Projects;
