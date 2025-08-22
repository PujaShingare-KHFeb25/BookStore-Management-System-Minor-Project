import React from 'react';
import { Carousel, Container } from 'react-bootstrap';
import './HomePage.css';

const HomePage = () => (
  <div className="mt-4 text-center">
    <Container>
      <h1>Welcome to the Book Store!</h1>
      <p>Discover your next great read.</p>
    </Container>

    {/* Carousel Section */}
    <Container fluid className="px-0 mb-5">
      <Carousel className="custom-carousel">
        <Carousel.Item>
          <img
            className="d-block w-100 img-fluid rounded mb-3 custom-carousel-img"
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
            alt="Books"
          />
          <Carousel.Caption>
            <h5>Books</h5>
            <p>Explore a wide variety of books.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100 img-fluid rounded mb-3 custom-carousel-img"
            src="https://images.unsplash.com/photo-1516979187457-637abb4f9353"
            alt="Stack of Books"
          />
          <Carousel.Caption>
            <h5>Stack of Books</h5>
            <p>Find your next favorite from our collection.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100 img-fluid rounded mb-3 custom-carousel-img"
            src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
            alt="Open Book"
          />
          <Carousel.Caption>
            <h5>Open Book</h5>
            <p>Dive into a new story today.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </Container>

    {/* Book Section */}
    <Container>
      <h3 className="mt-5 mb-4">Books Collection</h3>
      <div className="row">
        {[
          { src: "/kalam.jpg", title: "The Kalam", price: "$19.99" },
          { src: "/science.jpg", title: "Science", price: "$14.99" },
          { src: "/positive.jpg", title: "Positive Thinking", price: "$24.99" },
          { src: "/hari.jpg", title: "Harry Potter", price: "$29.99" },
          { src: "/math.jpg", title: "Mathematics", price: "$21.99" },
          { src: "/win.jpg", title: "Winners", price: "$17.99" },
          { src: "/re.jpg", title: "Recipe Book", price: "$26.99" },
          { src: "/math1.jpg", title: "Mathematics", price: "$12.99" },
          { src: "/story1.jpg", title: "Story Books", price: "$34.99" },
          { src: "/story2.jpg", title: "Story Books", price: "$18.99" },
          { src: "/story3.jpg", title: "Story Books", price: "$22.99" },
          { src: "/story4.jpg", title: "Story Books", price: "$27.99" },
          { src: "/silent.jpg", title: "Silent Patient", price: "$15.99" },
          { src: "/success.jpg", title: "Success Story", price: "$13.99" },
          { src: "/success3.jpg", title: "Success Story", price: "$16.99" },
          { src: "/success4.jpg", title: "Success Story", price: "$11.99" },
          { src: "/sudha.jpg", title: "Sudha Murthy", price: "$23.99" },
          { src: "/win2.jpg", title: "Winner", price: "$20.99" },
          { src: "/math1.jpg", title: "Mathematics", price: "$18.49" },
          { src: "/kalam2.jpg", title: "Dreams", price: "$25.99" },
          { src: "/kalam3.jpg", title: "One Good Friend", price: "$19.49" },
          { src: "/hari2.jpg", title: "Harry Potter", price: "$13.49" },
          { src: "/air.jpg", title: "Air Pollution", price: "$16.49" },
          { src: "/albert.jpg", title: "Albert Einstein", price: "$21.49" },
          { src: "/air2.jpg", title: "Air Pollution", price: "$23.49" },
          { src: "/ramayan.jpg", title: "Ramayan", price: "$20.49" },
        ].map((book, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <img
                src={book.src}
                className="card-img-top"
                alt={book.title}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text">{book.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  </div>
);

export default HomePage;
