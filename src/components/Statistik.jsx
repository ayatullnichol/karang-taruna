import { Container, Row, Col, Card } from "react-bootstrap";
import { statistik } from "../data.js";

export default function Statistik() {
  return (
    <Container className="statistik-wrap">
      <Card className="border-0 shadow-lg">
        <Row className="g-0 text-center py-3">
          {statistik.map((s) => (
            <Col xs={6} md={3} key={s.label} className="statistik-item" data-muncul>
              <b>{s.angka}</b><span>{s.label}</span>
            </Col>
          ))}
        </Row>
      </Card>
    </Container>
  );
}
