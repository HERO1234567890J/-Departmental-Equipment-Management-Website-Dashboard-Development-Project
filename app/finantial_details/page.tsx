import "@/public/styles/Dashboard.css";
import "@/public/styles/notification.css";
import Script from "next/script";
import Link from "next/link";
import NotificationSystem from "../Components/NotificationSystem";
import Image from "next/image";


// Head Component
const Head = () => {
  return (
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Financial</title>
      <link
        href="https://unpkg.com/boxicons@2.0.9/css/boxicons.min.css"
        rel="stylesheet"
      />
    </head>
  );
};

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
        <li className="active">
          <Link href="finantial_details">
            <i className="bx bxs-doughnut-chart"></i>
            <span className="text">Details</span>
          </Link>
        </li>
        <li>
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

const TableData = () => {
  return (
    <section className="table-data">
      <main className="table" id="customers_table">
        <section className="table__header">
          <h1>Detailed requests</h1>
          <div className="input-group">
            <input type="search" placeholder="Search Data..." />
            <img src="images/search.png" alt="Search" />
          </div>
          <div className="export__file">
            <label
              htmlFor="export-file"
              className="export__file-btn"
              title="Export File"
            ></label>
            <input type="checkbox" id="export-file" />
            <div className="export__file-options">
              <label>Export As &nbsp; &#10140;</label>
              <label htmlFor="export-file" id="toPDF">
                PDF <img src="images/pdf.png" alt="PDF" />
              </label>
              <label htmlFor="export-file" id="toJSON">
                JSON <img src="images/json.png" alt="JSON" />
              </label>
              <label htmlFor="export-file" id="toCSV">
                CSV <img src="images/csv.png" alt="CSV" />
              </label>
              <label htmlFor="export-file" id="toEXCEL">
                EXCEL <img src="images/excel.png" alt="Excel" />
              </label>
            </div>
          </div>
        </section>

        <section className="table__body">
          <table>
            <thead>
              <tr>
                <th>
                  Request number <span className="icon-arrow">&uarr;</span>
                </th>
                <th>
                  Name <span className="icon-arrow">&uarr;</span>
                </th>
                <th>
                  Description <span className="icon-arrow">&uarr;</span>
                </th>
                <th>
                  Date <span className="icon-arrow">&uarr;</span>
                </th>
                <th>
                  Quantity <span className="icon-arrow">&uarr;</span>
                </th>
                <th>
                  Action <span className="icon-arrow">&uarr;</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  id: 1,
                  name: "Ahmed Ashraf",
                  desc: "Game Controller",
                  date: "15 Jan, 2024",
                  qty: 5,
                },
                {
                  id: 2,
                  name: "Ahmed Ashraf",
                  desc: "Gaming Mouse",
                  date: "10 Feb, 2024",
                  qty: 8,
                },
                {
                  id: 3,
                  name: "Ahmed Ashraf",
                  desc: "Mechanical Keyboard",
                  date: "5 Mar, 2024",
                  qty: 6,
                },
                {
                  id: 4,
                  name: "Ahmed Ashraf",
                  desc: "VR Headset",
                  date: "20 Apr, 2024",
                  qty: 3,
                },
                {
                  id: 5,
                  name: "Ahmed Ashraf",
                  desc: "Gaming Chair",
                  date: "12 May, 2024",
                  qty: 7,
                },
                {
                  id: 6,
                  name: "Ahmed Ashraf",
                  desc: "External SSD",
                  date: "25 Jun, 2024",
                  qty: 9,
                },
                {
                  id: 7,
                  name: "Ahmed Ashraf",
                  desc: "4K Monitor",
                  date: "30 Jul, 2024",
                  qty: 2,
                },
                {
                  id: 8,
                  name: "Ahmed Ashraf",
                  desc: "Gaming Headset",
                  date: "18 Aug, 2024",
                  qty: 10,
                },
                {
                  id: 9,
                  name: "Ahmed Ashraf",
                  desc: "Streaming Camera",
                  date: "5 Sep, 2024",
                  qty: 4,
                },
                {
                  id: 10,
                  name: "Ahmed Ashraf",
                  desc: "Capture Card",
                  date: "21 Oct, 2024",
                  qty: 5,
                },
              ].map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>
                    <img src="images/Alex Gonley.jpg" alt="" />
                    {item.name}
                  </td>
                  <td>{item.desc}</td>
                  <td>{item.date}</td>
                  <td>
                    <strong>{item.qty}</strong>
                  </td>
                  <td>
                    <div className="buttons">
                      <button className="btn" id="success">
                        Accept
                      </button>
                      <button className="btn" id="error">
                        Ignore
                      </button>
                    </div>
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

const ScriptsLoader = () => {
  return (
    <>
      <Script src="/scripts/Dashboard.js" strategy="afterInteractive" />
      <Script src="/scripts/Tabel.js" strategy="afterInteractive" />
      <Script src="/scripts/notification.js" strategy="afterInteractive" />
    </>
  );
};

const FinancialDetails = () => {
  return (
    <div>
      <Sidebar />
      <section id="content">
        <Navbar />
        <main>
          <div className="head-title">
            <div className="left">
              <h1>Dashboard</h1>
              <ul className="breadcrumb">
                <li>
                  <a href="#">Dashboard</a>
                </li>
                <li>
                  <i className="bx bx-chevron-right"></i>
                </li>
                <li>
                  <a className="active" href="#">
                    Home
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
          <TableData />
        </main>
      </section>
      <NotificationSystem />
      <ScriptsLoader />
    </div>
  );
};

export default FinancialDetails;
