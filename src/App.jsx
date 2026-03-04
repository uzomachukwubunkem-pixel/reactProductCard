import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Card } from 'react-bootstrap';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

// Variable for first name – change this or leave empty
const firstName = "Uzoma"; // Try setting to "" to see the fallback

function App() {
  return (
    <Container className="d-flex flex-column align-items-center mt-5">
      {/* Product Card */}
      <Card style={{ width: '22rem' }} className="shadow-lg p-3 mb-5 bg-white rounded">
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* Greeting message */}
      <h2>
        Hello, {firstName ? firstName : "there"}!
      </h2>

      {/* Conditional image (shown only if firstName exists) */}
      {firstName && (
        <img
          src="https://i.pravatar.cc/150?u=profile"
          alt="Profile"
          className="rounded-circle mt-3"
          style={{ width: '80px', height: '80px', border: '3px solid #0d6efd' }}
        />
      )}
    </Container>
  );
}

export default App;
