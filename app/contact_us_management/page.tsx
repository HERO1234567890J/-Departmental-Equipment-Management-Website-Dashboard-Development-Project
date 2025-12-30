import "@/public/styles/Dashboard.css";
import Script from "next/script";
import Image from "next/image";
import Link from "next/link";

// Head Component
const Head = () => {
  return (
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Contact us</title>
      <link
        href="https://unpkg.com/boxicons@2.0.9/css/boxicons.min.css"
        rel="stylesheet"
      />
    </head>
  );
};

// Sidebar Component
const Sidebar = () => {
  return (
    <section id="sidebar">
      <Link href="finantial" className="brand">
        <i className="bx bxs-dollar-circle"></i>
        <span className="text">Financial</span>
      </Link>
      <ul className="side-menu top">
        <li>
          <Link href="/finantial">
            <i className="bx bxs-dashboard"></i>
            <span className="text">Dashboard</span>
          </Link>
        </li>
        <li>
          <Link href="finantial_details">
            <i className="bx bxs-doughnut-chart"></i>
            <span className="text">Details</span>
          </Link>
        </li>
        <li className="active">
          <Link href="/contact_us_finantial">
            <i className="bx bxs-message-dots"></i>
            <span className="text">Message</span>
          </Link>
        </li>
        <li>
          <Link href="#">
            <i className="bx bxs-bell"></i>
            <span className="text">Status</span>
          </Link>
        </li>
        <li>
          <Link href="/login">
            <i className="bx bx-log-out-circle"></i>
            <span className="text">Logout</span>
          </Link>
        </li>
      </ul>
    </section>
  );
};

// Navbar Component
const Navbar = () => {
  return (
    <nav>
      <i className="bx bx-menu"></i>
      <a href="#" className="nav-link">
        Categories
      </a>
      <input type="checkbox" id="switch-mode" hidden />
      <label htmlFor="switch-mode" className="switch-mode"></label>
      <a href="#" className="notification">
        <i className="bx bxs-bell"></i>
        <span className="num">8</span>
      </a>
      <a href="#" className="profile">
        <Image src="/img/user_17161326.png" width={40} height={40} alt="User" />
      </a>
    </nav>
  );
};

// BoxInfo Component
const BoxInfo = () => {
  return (
    <ul className="box-info">
      <li>
        <i className="bx bxs-calendar-check"></i>
        <span className="text">
          <h3>1020</h3>
          <p>New Requests</p>
        </span>
      </li>
      <li>
        <i className="bx bxs-group"></i>
        <span className="text">
          <h3>2834</h3>
          <p>Visitors</p>
        </span>
      </li>
      <li>
        <i className="bx bxs-dollar-circle"></i>
        <span className="text">
          <h3>$2543</h3>
          <p>Total Salary</p>
        </span>
      </li>
    </ul>
  );
};

// ContactForm Component
const ContactForm = () => {
  return (
    <div className="container-con">
      <div className="form">
        <div className="contact-info">
          <h3 className="title">Let's get in touch</h3>
          <p className="text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
            dolorum adipisci recusandae praesentium dicta!
          </p>

          <div className="info">
            <div className="information">
              <Image
                src="/img/map-locator_16256693.png"
                width={24}
                height={24}
                className="icon"
                alt="Location"
              />
              <p>92 Cherry Drive Uniondale, NY 11553</p>
            </div>
            <div className="information">
              <Image
                src="/img/sent-mail_16257742.png"
                width={24}
                height={24}
                className="icon"
                alt="Email"
              />
              <p>admission@sta.edu.eg</p>
            </div>
            <div className="information">
              <Image
                src="/img/telephone_5028506.png"
                width={24}
                height={24}
                className="icon"
                alt="Phone"
              />
              <p>19159</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <span className="circle one"></span>
          <span className="circle two"></span>
          <form action="Contact us.html" autoComplete="off">
            <h3 className="title">Contact us</h3>
            <div className="input-container">
              <input type="text" name="name" className="input" />
              <label htmlFor="name">Username</label>
              <span>Username</span>
            </div>
            <div className="input-container">
              <input type="email" name="email" className="input" />
              <label htmlFor="email">Email</label>
              <span>Email</span>
            </div>
            <div className="input-container">
              <input type="tel" name="phone" className="input" />
              <label htmlFor="phone">Phone</label>
              <span>Phone</span>
            </div>
            <div className="input-container textarea">
              <textarea name="message" className="input"></textarea>
              <label htmlFor="message">Message</label>
              <span>Message</span>
            </div>
            <input type="submit" value="Send" className="btn" />
          </form>
        </div>
      </div>
    </div>
  );
};

// ScriptsLoader Component
const ScriptsLoader = () => {
  return (
    <>
      <Script src="/scripts/Contact us.js" strategy="afterInteractive" />
      <Script src="/scripts/Dashboard.js" strategy="afterInteractive" />
    </>
  );
};

// Main ContactUsManagement Component
const ContactUsManagement = () => {
  return (
    <div>
      <Sidebar />
      <section id="content">
        <Navbar />
        <main>
          <div className="head-title">
            <div className="left">
              <h1>Message</h1>
              <ul className="breadcrumb">
                <li>
                  <a href="#">Message</a>
                </li>
                <li>
                  <i className="bx bx-chevron-right"></i>
                </li>
                <li>
                  <a className="active" href="#">
                    Contact us
                  </a>
                </li>
              </ul>
            </div>
            <a href="#" className="btn-download">
              <i className="bx bxs-cloud-download"></i>
              <span className="text">Download PDF</span>
            </a>
          </div>
          <BoxInfo />
          <ul className="box-info">
            <li>
              <ContactForm />
            </li>
          </ul>
        </main>
      </section>
      <ScriptsLoader />
    </div>
  );
};

export default ContactUsManagement;
