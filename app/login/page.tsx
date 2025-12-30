import "@/public/styles/Login.css";
import Script from "next/script";
import Image from "next/image";
import Link from "next/link";

// Head Component
const Head = () => {
  return (
    <head>
      <meta charSet="UTF-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Sign in & Sign up Form</title>
    </head>
  );
};

// SignInForm Component
const SignInForm = () => {
  return (
    <form action="/Login.html" autoComplete="off" className="sign-in-form">
      <div className="logo">
        <Image
          src="/img/أكاديمية-السويدي.webp"
          width={50}
          height={50}
          alt="أكاديمية-السويدي"
        />
        <h4></h4>
      </div>

      <div className="heading">
        <h2>Welcome Back</h2>
        <h6>Not registered yet?</h6>
        <a href="#" className="toggle">
          Sign up
        </a>
      </div>

      <div className="actual-form">
        <div className="input-wrap">
          <input
            type="text"
            minLength={4}
            className="input-field"
            autoComplete="off"
            required
          />
          <label>Name</label>
        </div>

        <div className="input-wrap">
          <input
            type="password"
            minLength={4}
            className="input-field"
            autoComplete="off"
            required
          />
          <label>Password</label>
        </div>

        <input type="submit" value="Sign In" className="sign-btn" />

        <p className="text">
          Forgotten your password or your login details?{" "}
          <a href="#">Get help</a> signing in
        </p>
      </div>
    </form>
  );
};

// SignUpForm Component
const SignUpForm = () => {
  return (
    <form action="/Login.html" autoComplete="off" className="sign-up-form">
      <div className="logo">
        <Image
          src="/img/أكاديمية-السويدي.webp"
          width={50}
          height={50}
          alt="أكاديمية-السويدي"
        />
        <h4></h4>
      </div>

      <div className="heading">
        <h2>Get Started</h2>
        <h6>Already have an account?</h6>
        <a href="#" className="toggle">
          Sign in
        </a>
      </div>

      <div className="actual-form">
        <div className="input-wrap">
          <input
            type="text"
            minLength={4}
            className="input-field"
            autoComplete="off"
            required
          />
          <label>Name</label>
        </div>

        <div className="input-wrap">
          <input
            type="email"
            className="input-field"
            autoComplete="off"
            required
          />
          <label>Email</label>
        </div>

        <div className="input-wrap">
          <input
            type="password"
            minLength={4}
            className="input-field"
            autoComplete="off"
            required
          />
          <label>Password</label>
        </div>

        <input type="submit" value="Sign Up" className="sign-btn" />

        <p className="text">
          By signing up, I agree to the <a href="#">Terms of Services</a> and{" "}
          <a href="#">Privacy Policy</a>
        </p>
      </div>
    </form>
  );
};

// Carousel Component
const Carousel = () => {
  return (
    <div className="carousel">
      <div className="images-wrapper">
        <Image
          src="/img/WhatsApp Image 2024-12-28 at 01.33.25_0cbe8581.jpg"
          width={400}
          height={400}
          className="image img-1 show"
          alt=""
        />
        <Image
          src="/img/1703429359741.jpeg"
          width={400}
          height={400}
          className="image img-2"
          alt=""
        />
        <Image
          src="/img/Elsewedy-Technical-Academy-back.jpg"
          width={400}
          height={400}
          className="image img-3"
          alt=""
        />
      </div>

      <div className="text-slider">
        <div className="text-wrap">
          <div className="text-group">
            <h2>Create your own courses</h2>
            <h2>Customize as you like</h2>
            <h2>Invite students to your class</h2>
          </div>
        </div>

        <div className="bullets">
          <span className="active" data-value="1"></span>
          <span data-value="2"></span>
          <span data-value="3"></span>
        </div>
      </div>
    </div>
  );
};

// ScriptsLoader Component
const ScriptsLoader = () => {
  return <Script src="/scripts/Login.js" strategy="afterInteractive" />;
};

// Main Login Component
const Login = () => {
  return (
    <main>
      <div className="box">
        <div className="inner-box">
          <div className="forms-wrap">
            <SignInForm />
            <SignUpForm />
          </div>
          <Carousel />
        </div>
      </div>
      <ScriptsLoader />
    </main>
  );
};

export default Login;
