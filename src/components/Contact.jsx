import React from 'react';
import { Container, Form, Button, Row, Col } from 'react-bootstrap';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for reaching out!');
    };

    return (
        <div id="contact" className="bg-light py-5">
            <Container className="py-5">
                <Row className="justify-content-center">
                    <Col md={8} lg={6}>
                        <h2 className="text-center mb-4 display-5 fw-bold">Contact Me</h2>
                        <Form onSubmit={handleSubmit} className="bg-white p-4 p-md-5 rounded shadow-sm">
                            <Form.Group className="mb-3" controlId="formName">
                                <Form.Label className="fw-semibold">Name</Form.Label>
                                <Form.Control type="text" placeholder="Enter your name" required />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formEmail">
                                <Form.Label className="fw-semibold">Email address</Form.Label>
                                <Form.Control type="email" placeholder="Enter your email" required />
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="formMessage">
                                <Form.Label className="fw-semibold">Message</Form.Label>
                                <Form.Control as="textarea" rows={4} placeholder="Your message" required />
                            </Form.Group>

                            <div className="d-grid">
                                <Button variant="primary" type="submit" size="lg">
                                    Send Message
                                </Button>
                            </div>
                        </Form>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Contact;
