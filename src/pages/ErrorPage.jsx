import { Link, useRouteError } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import petGif from "../assets/pet.gif";
import { Helmet } from "react-helmet-async";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <>
      <Helmet>
        <title>Page Not Found - WarmPaws</title>
        <meta name="description" content="The page you're looking for could not be found." />
      </Helmet>
      <div className="min-h-screen bg-base-200 flex items-center justify-center px-4 py-12">
        <div className="text-center max-w-3xl">
          {/* Funny Pet GIF */}
          <div className="flex justify-center mb-8" data-aos="zoom-in">
            <div className="relative">
              {/* Main Pet GIF */}
              <img
                src={petGif}
                alt="Confused Pet"
                className="w-96 h-96 object-contain drop-shadow-2xl rounded-2xl"
              />

              {/* Floating Paw Prints */}
              <div className="absolute -top-4 -left-4 text-4xl animate-bounce">🐾</div>
              <div
                className="absolute -top-2 -right-6 text-3xl animate-bounce"
                style={{ animationDelay: "0.1s" }}
              >
                🐾
              </div>
              <div
                className="absolute -bottom-2 left-8 text-3xl animate-bounce"
                style={{ animationDelay: "0.2s" }}
              >
                🐾
              </div>
            </div>
          </div>

          {/* Error Title */}
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Woof! Something Went Wrong</h2>

          {/* Funny Message */}
          <div className="space-y-2 mb-8">
            <p className="text-lg md:text-xl text-accent max-w-2xl mx-auto">
              {error?.statusText || error?.message || "This page ran away faster than a squirrel! 🐿️"}
            </p>
            <p className="text-md text-accent italic">
              "I tried to fetch it, but it's buried somewhere in the internet backyard..."
              <span className="ml-2">🦴</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              to="/"
              className="btn btn-primary text-white btn-lg gap-2 hover:scale-105 transition-transform"
            >
              <FaHome />
              Take Me Home
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="mb-8">
            <p className="text-accent mb-4 font-semibold">🔗 Explore Our Popular Pages:</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/services"
                className="badge badge-lg badge-primary text-white hover:badge-secondary transition-colors"
              >
                Winter Services
              </Link>
              <Link
                to="/login"
                className="badge badge-lg badge-primary text-white hover:badge-secondary transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="badge badge-lg badge-primary text-white hover:badge-secondary transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Animated Paw Trail */}
          <div className="flex justify-center gap-6 text-3xl opacity-30">
            <span className="animate-pulse">🐾</span>
            <span className="animate-pulse" style={{ animationDelay: "0.2s" }}>
              🐾
            </span>
            <span className="animate-pulse" style={{ animationDelay: "0.4s" }}>
              🐾
            </span>
            <span className="animate-pulse" style={{ animationDelay: "0.6s" }}>
              🐾
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ErrorPage;
