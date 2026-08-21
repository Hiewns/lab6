import React from 'react'
import { Button, Card, Col, Container, Form, Nav, Navbar, Row } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import { useSyllabus } from '../hooks/useSyllabus'

function SubjectDetail() {
    const navigate = useNavigate()
    const { id } = useParams()

    const { subjects } = useSyllabus()

    const subject = subjects.find(
        s => String(s.id) === String(id)
    )

    if (!subject) {
        return (
            <Container className="mt-5">
                <h3>Subject not found</h3>

                <Button onClick={() => navigate('/syllabus')}>
                    Back to list
                </Button>
            </Container>
        )
    }

    return (
        <Container fluid>
            <Row>
                <Navbar>
                    <Navbar.Brand>
                        <h2>Subject Detail Management</h2>
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="main-navbar" />

                    <Navbar.Collapse id="main-navbar">
                        <Nav className="ms-auto">
                            <Nav.Item>
                                <Button onClick={() => navigate('/syllabus')}>
                                    Back to list
                                </Button>
                            </Nav.Item>
                        </Nav>
                    </Navbar.Collapse>
                </Navbar>

                <hr />
            </Row>

            <Row>
                <Card
                    style={{
                        width: '500px',
                        margin: '50px auto',
                        padding: '20px'
                    }}
                >
                    <Card.Title>
                        Subject Information
                    </Card.Title>

                    <Form.Group className="mb-3">
                        <Form.Label>
                            <strong>Code</strong>
                        </Form.Label>

                        <Form.Control
                            value={subject.code}
                            readOnly
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>
                            <strong>Name</strong>
                        </Form.Label>

                        <Form.Control
                            value={subject.name}
                            readOnly
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>
                            <strong>Curriculum</strong>
                        </Form.Label>

                        <Form.Control
                            value={subject.curriculum}
                            readOnly
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>
                            <strong>Semester</strong>
                        </Form.Label>

                        <Form.Control
                            value={subject.semester}
                            readOnly
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>
                            <strong>Credits</strong>
                        </Form.Label>

                        <Form.Control
                            value={subject.credits}
                            readOnly
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>
                            <strong>Pre-requisites</strong>
                        </Form.Label>

                        <Form.Control
                            value={
                                subject.preRequisites?.length > 0
                                    ? subject.preRequisites.join(', ')
                                    : 'None'
                            }
                            readOnly
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>
                            <strong>Description</strong>
                        </Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={subject.description}
                            readOnly
                        />
                    </Form.Group>

                    <Row className="mt-2">
                        <Col>
                            <Button>
                                Edit
                            </Button>
                        </Col>

                        <Col className="text-end">
                            <Button variant="danger">
                                Delete
                            </Button>
                        </Col>
                    </Row>
                </Card>
            </Row>
        </Container>
    )
}

export default SubjectDetail