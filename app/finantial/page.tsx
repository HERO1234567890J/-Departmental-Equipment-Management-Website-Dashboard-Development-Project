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
      <title>Financial</title>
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
        <li className="active">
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
  id: string;
  name: string;
  department: string;
  description: string;
  quantity: number;
  date: string;
  imagePath: string; // حقل جديد لمسار الصورة
}

const TableData = () => {
  const requests: RequestItem[] = [
    {
      id: "M_1",
      name: "Omar abuzeid",
      department: "Oracle",
      description: "HDMI cable",
      quantity: 10,
      date: "17 Dec, 2022",
      imagePath: "images/Zinzu Chan Lee.jpg",
    },
    {
      id: "M_2",
      name: "Yasmine hamad",
      department: "Electronics",
      description: "Test board",
      quantity: 20,
      date: "27 Aug, 2023",
      imagePath: "images/Jeet Saru.jpg",
    },
    {
      id: "M_3",
      name: "Adam Atteya",
      department: "Oracle",
      description: "RAM 8",
      quantity: 12,
      date: "14 Mar, 2023",
      imagePath: "images/Sonal Gharti.jpg",
    },
    {
      id: "M_4",
      name: "Abdelrahman Mohamed",
      department: "Electronics",
      description: "Sensors",
      quantity: 23,
      date: "25 May, 2023",
      imagePath: "images/Alson GC.jpg",
    },
    {
      id: "M_5",
      name: "Adly Abdelmaseeh",
      department: "Oracle",
      description: "Keyboards",
      quantity: 3,
      date: "23 Apr, 2023",
      imagePath: "images/Sarita Limbu.jpg",
    },
    {
      id: "M_6",
      name: "Omar Fawzy",
      department: "Oracle",
      description: "Mouse",
      quantity: 4,
      date: "23 Apr, 2023",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: "M_7",
      name: "Shahd mahmoud",
      department: "Mechtronics",
      description: "Speakers",
      quantity: 11,
      date: "20 May, 2023",
      imagePath: "images/Alson GC.jpg",
    },
    {
      id: "M_8",
      name: "Sally Taha",
      department: "Electronics",
      description: "Security components",
      quantity: 9,
      date: "30 Feb, 2023",
      imagePath: "images/Sarita Limbu.jpg",
    },
    {
      id: "M_9",
      name: "Dareen Mahmoud",
      department: "Oracle",
      description: "Monitors",
      quantity: 4,
      date: "22 Dec, 2023",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: "M_10",
      name: "Hana Hany",
      department: "Oracle",
      description: "Power supplies",
      quantity: 6,
      date: "22 Dec, 2023",
      imagePath: "images/Alex Gonley.jpg",
    },
    {
      id: "M_11",
      name: "Esraa Mahmoud",
      department: "Oracle",
      description: "Pointer Access",
      quantity: 4,
      date: "22 Dec, 2023",
      imagePath: "images/Alex Gonley.jpg",
    },
  ];

  return (
    <section className="table-data">
      <main className="table" id="customers_table">
        <section className="table__header">
          <h1>Management Requests</h1>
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
                  Management ID <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Name <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Department <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Description <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Quantity <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Date <span className="icon-arrow">↑</span>
                </th>
                <th>
                  Details <span className="icon-arrow">↑</span>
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
                  <td>{item.department}</td>
                  <td>{item.description}</td>
                  <td>
                    <strong>{item.quantity}</strong>
                  </td>
                  <td>{item.date}</td>
                  <td></td>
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
    </>
  );
};

// Main Financial Component
const Financial = () => {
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
      <ScriptsLoader />
    </div>
  );
};

export default Financial;