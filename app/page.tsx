import "@/public/styles/Student.css";
import "@/public/styles/Footer.css";
import "@/public/styles/Form.css";
import Script from "next/script";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faSearch,
  faUser,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

// icons
library.add(faSearch, faUser, faBars, faTimes);

// Head Component
const Head = () => {
  return (
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>STA System</title>
    </head>
  );
};

// Header Component
const Header = () => {
  return (
    <header className="header" id="header">
      <nav className="nav container">
        <Link href="#">
          <Image
            src="/img/أكاديمية-السويدي.webp"
            width={150}
            height={150}
            className="nav_logo"
            alt="أكاديمية-السويدي"
          />
        </Link>

        <div className="nav__menu" id="nav-menu">
          <ul className="nav__list">
            <li className="active">
              <Link href="#" className="nav__link">
                Request
              </Link>
            </li>
            <li className="nav__item">
              <Link href="#" className="nav__link">
                Status
              </Link>
            </li>
            <li className="nav__item">
              <Link href="/student_details" className="nav__link">
                Details
              </Link>
            </li>
          </ul>
          <div className="nav__close" id="nav-close">
            <FontAwesomeIcon icon={faTimes} />
          </div>
        </div>

        <div className="nav__actions">
          <FontAwesomeIcon
            icon={faSearch}
            className="nav__search"
            id="search-btn"
          />
          <FontAwesomeIcon
            icon={faUser}
            className="nav__login"
            id="login-btn"
          />
          <div className="nav__toggle" id="nav-toggle">
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>
      </nav>
    </header>
  );
};

// Search Component
const Search = () => {
  return (
    <div className="search" id="search">
      <form action="" className="search__form">
        <FontAwesomeIcon icon={faSearch} className="search__icon" />
        <input
          type="search"
          placeholder="What are you looking for?"
          className="search__input"
        />
      </form>
      <FontAwesomeIcon
        icon={faTimes}
        className="search__close"
        id="search-close"
      />
    </div>
  );
};

// Login Component
const LoginForm = () => {
  return (
    <div className="login" id="login">
      <form action="" className="login__form">
        <a href="#">
          <Image
            src="/img/أكاديمية-السويدي.webp"
            width={100}
            height={100}
            className="nav_logo1"
            alt="أكاديمية-السويدي"
          />
        </a>

        <div className="login__group">
          <div>
            <label htmlFor="email" className="login__label">
              Email
            </label>
            <input
              type="email"
              placeholder="Write your email"
              id="email"
              className="login__input"
            />
          </div>
          <div>
            <label htmlFor="password" className="login__label">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              id="password"
              className="login__input"
            />
          </div>
        </div>

        <div>
          <p className="login__signup">
            You do not have an account? <a href="#">Sign up</a>
          </p>
          <a href="#" className="login__forgot">
            You forgot your password
          </a>
          <button type="submit" className="login__button">
            Log In
          </button>
        </div>
      </form>
      <FontAwesomeIcon
        icon={faTimes}
        className="login__close"
        id="login-close"
      />
    </div>
  );
};

// FormWizard Component
const FormWizard = () => {
  return (
    <section>
      <form className="form-wizard">
        <div className="completed" hidden>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <h3>Request Successful!</h3>
          <p>Your order has been delivered.</p>
        </div>

        <h1>Request an order</h1>

        <div className="progress-container">
          <div className="progress"></div>
          <ol>
            <li className="current">Personal</li>
            <li>Contact</li>
            <li>Order</li>
            <li>Comment</li>
          </ol>
        </div>

        <div className="steps-container">
          <div className="step">
            <h3>Personal Information</h3>
            <div className="form-control">
              <label htmlFor="first-name">First Name</label>
              <input type="text" id="first-name" name="first-name" required />
            </div>
            <div className="form-control">
              <label htmlFor="last-name">Last Name</label>
              <input type="text" id="last-name" name="last-name" required />
            </div>
          </div>
          <div className="step">
            <h3>Contact Information</h3>
            <div className="form-control">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-control">
              <label htmlFor="phone">Phone</label>
              <input type="tel" id="phone" name="phone" required />
            </div>
          </div>
          <div className="step">
            <h3>Request Information</h3>
            <div className="form-control">
              <label htmlFor="academy">Academy</label>
              <input type="text" id="academy" name="academy" required />
            </div>
            <div className="form-control">
              <label htmlFor="component">Component</label>
              <input type="text" id="component" name="component" required />
            </div>
            <div className="form-control">
              <label htmlFor="quantity">Quantity</label>
              <input type="number" id="quantity" name="quantity" required />
            </div>
          </div>
          <div className="step">
            <h3>Comment</h3>
            <div className="form-control">
              <label htmlFor="comment">Type your comment here</label>
              <textarea
                name="comment"
                id="comment"
                rows={4}
                required
              ></textarea>
            </div>
          </div>
        </div>

        <div className="controls">
          <button type="button" className="prev-btn">
            Prev
          </button>
          <button type="button" className="next-btn">
            Next
          </button>
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer>
      <div className="wave" id="wave1"></div>
      <div className="wave" id="wave2"></div>
      <div className="wave" id="wave3"></div>
      <div className="wave" id="wave4"></div>
      <p>Copyright © 2025 All Right Reserved Sta Foundation</p>
    </footer>
  );
};

// ScriptsLoader Component
const ScriptsLoader = () => {
  return (
    <>
      <Script src="/scripts/main.js" strategy="afterInteractive" />
      <Script src="/scripts/Form.js" strategy="afterInteractive" />
    </>
  );
};

// Main Student Component
const Student = () => {
  return (
    <>
      <Header />
      <Search />
      <LoginForm />
      <FormWizard />
      <Footer />
      <ScriptsLoader />
    </>
  );
};

export default Student;
