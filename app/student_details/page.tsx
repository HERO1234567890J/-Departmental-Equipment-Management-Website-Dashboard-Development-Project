import "@/public/styles/Student.css";
import "@/public/styles/Footer.css";
import "@/public/styles/Student_Details.css";
import Script from "next/script";
import Image from "next/image";
import type { NextPage } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faSearch,
  faUser,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

library.add(faSearch, faUser, faBars, faTimes);

// Head Component
const Head = () => {
  return (
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="X-UA-Compatible" content="ie=edge" />
      <title>Management table</title>
    </head>
  );
};

// Header Component
const Header = () => {
  return (
    <header className="header" id="header">
      <nav className="nav container">
        <Link href="/">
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
            <li className="nav__item">
              <Link href="/" className="nav__link">
                Request
              </Link>
            </li>
            <li className="nav__item">
              <Link href="#" className="nav__link">
                Status
              </Link>
            </li>
            <li className="active">
              <Link href="#" className="nav__link">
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

// LoginForm Component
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

// TableData Component with TypeScript Types
interface RequestItem {
  id: number;
  name: string;
  academy: string;
  description: string;
  quantity: number;
  date: string;
  status: "cancelled" | "pending" | "Accepted";
  imagePath: string;
}

const TableData = () => {
  const requests: RequestItem[] = [
    {
      id: 1,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "HDMI cable",
      quantity: 10,
      date: "17 Dec, 2022",
      status: "cancelled",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 2,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Test board",
      quantity: 20,
      date: "27 Aug, 2023",
      status: "cancelled",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 3,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "RAM 8",
      quantity: 12,
      date: "14 Mar, 2023",
      status: "pending",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 4,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Sensors",
      quantity: 23,
      date: "25 May, 2023",
      status: "Accepted",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 5,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Keyboards",
      quantity: 3,
      date: "23 Apr, 2023",
      status: "Accepted",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 6,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Mouse",
      quantity: 4,
      date: "23 Apr, 2023",
      status: "Accepted",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 7,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Speakers",
      quantity: 11,
      date: "20 May, 2023",
      status: "Accepted",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 8,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Security components",
      quantity: 9,
      date: "30 Feb, 2023",
      status: "pending",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 9,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Monitors",
      quantity: 4,
      date: "22 Dec, 2023",
      status: "pending",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 10,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Power supplies",
      quantity: 6,
      date: "22 Dec, 2023",
      status: "pending",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 11,
      name: "Ahmed Ashraf",
      academy: "STA1",
      description: "Pointer Access",
      quantity: 4,
      date: "22 Dec, 2023",
      status: "cancelled",
      imagePath: "images/Alex Gonley.jpg",
    },
  ];

  return (
    <section>
      <main className="table" id="customers_table">
        <section className="table__header">
          <h1>Detailed requests</h1>
          <div className="input-group">
            <input type="search" placeholder="Search Data..." />
            <img src="/images/search.png" alt="Search" />
          </div>
          <div className="export__file">
            <label
              htmlFor="export-file"
              className="export__file-btn"
              title="Export File"
            ></label>
            <input type="checkbox" id="export-file" />
            <div className="export__file-options">
              <label>Export As   ➜</label>
              <label htmlFor="export-file" id="toPDF">
                PDF <img src="/images/pdf.png" alt="PDF" />
              </label>
              <label htmlFor="export-file" id="toJSON">
                JSON <img src="/images/json.png" alt="JSON" />
              </label>
              <label htmlFor="export-file" id="toCSV">
                CSV <img src="/images/csv.png" alt="CSV" />
              </label>
              <label htmlFor="export-file" id="toEXCEL">
                EXCEL <img src="/images/excel.png" alt="Excel" />
              </label>
            </div>
          </div>
        </section>

        <section className="table__body">
          <table>
            <thead>
              <tr>
                <th>
                  Request number <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Name <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Academy <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Description <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Quantity <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Request Date <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Action taken <span className="icon-arrow">↑</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {requests.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>
                    <Image
                      src={`/${item.imagePath}`}
                      width={40}
                      height={40}
                      alt={item.name}
                    />
                    {item.name}
                  </td>
                  <td>{item.academy}</td>
                  <td>{item.description}</td>
                  <td>
                    <strong>{item.quantity}</strong>
                  </td>
                  <td>{item.date}</td>
                  <td>
                    <p className={`status ${item.status}`}>
                      {item.status === "Accepted"
                        ? "Accepted"
                        : item.status === "cancelled"
                        ? "Cancelled"
                        : "Pending"}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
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
      <Script src="/scripts/Tabel.js" strategy="afterInteractive" />
    </>
  );
};

// Main StudentDetails Component
const StudentDetails = () => {
  return (
    <>
      <Header />
      <Search />
      <LoginForm />
      <TableData />
      <Footer />
      <ScriptsLoader />
    </>
  );
};

export default StudentDetails;
