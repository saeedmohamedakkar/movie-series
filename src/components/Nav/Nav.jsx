import React, { useState, useRef, useEffect } from "react"
import { Link } from "react-router-dom";
import { BiSolidCameraMovie } from 'react-icons/bi';
import { BsMoonStars } from "react-icons/bs";
import { BsSun } from "react-icons/bs";
import axios from 'axios';
import { useDispatch } from "react-redux";
import { getOneSeries } from "../../redux-system/SeriesDetailsSlice";
import { getOneMovie } from './../../redux-system/movieDetailsSlice';
import { getSeriesReviews } from "../../redux-system/seriesReviewsSlice";
import { getSeriesKeyWords } from "../../redux-system/seriesKeyWordsSlice";
import { getSriesCast } from "../../redux-system/seriesCastSlice";
import { TbSearch } from "react-icons/tb";




function Nav({ changeBg, isDark }) {

  let [isMovie, setIsMovie] = useState(true)

  let [searchValue, setSearchValue] = useState("")

  let [mySearchValue, setMySearchValue] = useState([])

  const dispatch = useDispatch()



  // handle movie Search

  function movieSearch() {


    const options = {
      method: 'GET',
      url: 'https://api.themoviedb.org/3/search/movie',
      params: { query: `${searchValue}`, include_adult: 'false', language: 'en-US', page: '1' },
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NzY3M2IyOTI5MDc5YmJmMWQwOTgxMmEzMWMzMzhkZiIsInN1YiI6IjY1NGMyZTYzZmQ0ZjgwMDBlNDgxZDdkMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.R8E56ngjOiQMKmlAO8SDEoEl7sq6aKciKIIk34Mop7A'
      }
    };

    axios
      .request(options)
      .then(function (response) {
        setMySearchValue(response.data.results);
      })
      .catch(function (error) {
        console.error(error);
      });




  }
  //////////////////////////////////////////////////////
  function itIsMovie(e) {
    e.preventDefault()
    setIsMovie(true)
  }
  //////////////////////////////////////////////////////
  function itIsSeries(e) {
    e.preventDefault()
    setIsMovie(false)
  }
  ///////////////////////////////////////////////////////
  // handle series Search

  function seriesSearch() {

    const options = {
      method: 'GET',
      url: 'https://api.themoviedb.org/3/search/tv',
      params: { query: `${searchValue}`, include_adult: 'false', language: 'en-US', page: '1' },
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NzY3M2IyOTI5MDc5YmJmMWQwOTgxMmEzMWMzMzhkZiIsInN1YiI6IjY1NGMyZTYzZmQ0ZjgwMDBlNDgxZDdkMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.R8E56ngjOiQMKmlAO8SDEoEl7sq6aKciKIIk34Mop7A'
      }
    };

    axios
      .request(options)
      .then(function (response) {
        setMySearchValue(response.data.results);
      })
      .catch(function (error) {
        console.error(error);
      });
  }


  //////////////////////////////////////////////////////
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);

  // Close search dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);



  /////////////////////////////////////////////////////


  return (<>



    <nav className="navbar navbar-expand-lg navbar-dark bg-dark position-relative">
      <div className="container-fluid px-3">

        {/* Logo */}
        <h3 className="navbar-brand mx-2 text-warning mb-0">
          Movies <BiSolidCameraMovie />
        </h3>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Left: Pages */}
          <ul className="navbar-nav flex-lg-row align-items-center gap-lg-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/movies">
                Movies
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/series">
                Series
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contactUs">
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Center: Search Input */}

          <div className="flex-grow-1 d-flex justify-content-center my-3 my-lg-0 px-lg-3">
            <div
              ref={searchRef}
              className="position-relative w-100"
              style={{ maxWidth: "280px", minWidth: "0" }}
            >
              <input
                onKeyUp={() => isMovie ? movieSearch() : seriesSearch()}
                onChange={(e) => {
                  setSearchValue(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="form-control"
                type="search"
                placeholder={isMovie ? "Search Movies..." : "Search Series..."}
                aria-label="Search"
                autoComplete="off"
              />

              {isSearchOpen && searchValue.trim().length > 0 && (
                <div
                  className="position-absolute bg-dark text-light rounded-3 shadow-lg"
                  style={{
                    top: "calc(100% + 12px)",
                    left: 0,
                    width: "min(340px, calc(100vw - 32px))",
                    maxHeight: "350px",
                    overflowY: "auto",
                    overflowX: "hidden",
                    zIndex: 9999,
                    border: "1px solid rgba(255,255,255,0.12)",
                    animation: "fadeIn 0.2s ease-in-out",
                  }}
                >
                  <div className="px-3 py-2 border-bottom border-secondary d-flex justify-content-between align-items-center">
                    <small className="text-secondary">
                      {isMovie ? "MOVIE RESULTS" : "SERIES RESULTS"}
                    </small>

                    <small className="text-secondary">
                      {mySearchValue.length} results
                    </small>
                  </div>

                  {mySearchValue.length > 0 ? (
                    mySearchValue.map((item) => (
                      <Link
                        key={item.id}
                        className="text-decoration-none"
                        to={isMovie ? `/movieDetails/${item.id}` : `/seriesDetails/${item.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchValue("");

                          if (isMovie) {
                            dispatch(getOneMovie(item.id));
                          } else {
                            dispatch(getSeriesKeyWords(item.id));
                            dispatch(getSriesCast(item.id));
                            dispatch(getSeriesReviews(item.id));
                            dispatch(getOneSeries(item.id));
                          }
                        }}
                      >
                        <div
                          className="px-3 py-3 text-light d-flex align-items-center justify-content-between search-result-item"
                          style={{
                            borderBottom: "1px solid rgba(255,255,255,0.06)",
                            transition: "background 0.2s ease",
                          }}
                        >
                          <span>
                            {isMovie ? item.original_title : item.name}
                          </span>

                          <TbSearch className="text-secondary" />
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="text-center py-4 text-secondary">
                      <TbSearch size={25} className="mb-2" />
                      <p className="mb-0">No results found</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Search Buttons + Dark Mode */}
          <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 mt-2 mt-lg-0">

            <button
              onClick={itIsMovie}
              className={isMovie ? "btn btn-sm btn-success mobile-small-btn" : "btn btn-sm btn-outline-success mobile-small-btn"}
              type="button"
            >
              Movies <TbSearch className="text-white" />
            </button>

            <button
              onClick={itIsSeries}
              className={isMovie ? "btn btn-sm btn-outline-info mobile-small-btn" : "btn btn-sm btn-info mobile-small-btn"}
              type="button"
            >
              Series <TbSearch className="text-info" />
            </button>

            <button
              onClick={changeBg}
              className={isDark ? "btn btn-dark text-info" : "btn btn-dark text-warning"}
              type="button"
            >
              {isDark ? <BsMoonStars /> : <BsSun />}
            </button>

          </div>

        </div>
      </div>
    </nav>



  </>
  );
}

export default Nav



