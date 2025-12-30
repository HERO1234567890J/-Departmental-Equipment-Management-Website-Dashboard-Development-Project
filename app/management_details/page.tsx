import "@/public/styles/Dashboard.css";
import "@/public/styles/notification.css";
import Script from "next/script";
import Image from "next/image";
import Link from "next/link";

// Head Component
const Head = () => {
  return (
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Management</title>
      <link
        href="https://unpkg.com/boxicons@2.0.9/css/boxicons.min.css"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css"
      />
    </head>
  );
};

// Sidebar Component
const Sidebar = () => {
  return (
    <section id="sidebar">
      <Link href="/management_details" className="brand">
        <i className="bx bxs-cog"></i>
        <span className="text">Management</span>
      </Link>
      <ul className="side-menu top">
        <li>
          <Link href="/management">
            <i className="bx bxs-dashboard"></i>
            <span className="text">Dashboard</span>
          </Link>
        </li>
        <li className="active">
          <Link href="#">
            <i className="bx bxs-doughnut-chart"></i>
            <span className="text">Details</span>
          </Link>
        </li>
        <li>
          <Link href="/contact_us_management">
            <i className="bx bxs-message-dots"></i>
            <span className="text">Message</span>
          </Link>
        </li>
        <li>
          <a href="#">
            <i className="bx bxs-bell"></i>
            <span className="text">Status</span>
          </a>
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

// TableData Component with TypeScript Types
interface RequestItem {
  id: number;
  name: string;
  description: string;
  date: string;
  quantity: number;
  imagePath: string; // حقل لمسار الصورة
}

const TableData = () => {
  const requests: RequestItem[] = [
    {
      id: 1,
      name: "Ahmed Ashraf",
      description: "HDMI cable",
      date: "17 Dec, 2022",
      quantity: 10,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 2,
      name: "Ahmed Ashraf",
      description: "Test board",
      date: "27 Aug, 2023",
      quantity: 20,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 3,
      name: "Ahmed Ashraf",
      description: "RAM 8",
      date: "14 Mar, 2023",
      quantity: 12,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 4,
      name: "Ahmed Ashraf",
      description: "Sensors",
      date: "25 May, 2023",
      quantity: 23,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 5,
      name: "Ahmed Ashraf",
      description: "Keyboards",
      date: "23 Apr, 2023",
      quantity: 3,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 6,
      name: "Ahmed Ashraf",
      description: "Mouse",
      date: "23 Apr, 2023",
      quantity: 4,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 7,
      name: "Ahmed Ashraf",
      description: "Speakers",
      date: "20 May, 2023",
      quantity: 11,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 8,
      name: "Ahmed Ashraf",
      description: "Security components",
      date: "30 Feb, 2023",
      quantity: 9,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 9,
      name: "Ahmed Ashraf",
      description: "Monitors",
      date: "22 Dec, 2023",
      quantity: 4,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 10,
      name: "Ahmed Ashraf",
      description: "Power supplies",
      date: "22 Dec, 2023",
      quantity: 6,
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: 11,
      name: "Ahmed Ashraf",
      description: "Pointer Access",
      date: "22 Dec, 2023",
      quantity: 4,
      imagePath: "images/Alex Gonley.jpg",
    },
  ];

  return (
    <section className="table-data">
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
                  Description <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Date <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Quantity <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Action <span className="icon-arrow">↑</span>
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
                  <td>{item.description}</td>
                  <td>{item.date}</td>
                  <td>
                    <strong>{item.quantity}</strong>
                  </td>
                  <td>
                    <ul className="notifications"></ul>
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

// ScriptsLoader Component
const ScriptsLoader = () => {
  return (
    <>
      <Script src="/scripts/Dashboard.js" strategy="afterInteractive" />
      <Script src="/scripts/Tabel.js" strategy="afterInteractive" />
      <Script src="/scripts/notification.js" strategy="afterInteractive" />
    </>
  );
};

// Main Management Component
const Management = () => {
  return (
    <div>
      <Sidebar />
      <section id="content">
        <Navbar />
        <main>
          <div className="head-title">
            <div className="left">
              <h1>Details</h1>
              <ul className="breadcrumb">
                <li>
                  <a href="#">Details</a>
                </li>
                <li>
                  <i className="bx bx-chevron-right"></i>
                </li>
                <li>
                  <a className="active" href="#">
                    Over All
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
      <ScriptsLoader />
    </div>
  );
};

export default Management;
