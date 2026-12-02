import axios from 'axios';
import React, { useState, useEffect, useRef } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { CgGitFork, CgCoffee } from "react-icons/cg";
import { ImBlog } from "react-icons/im";
import {
  AiFillStar,
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
  AiFillHeart,
} from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";
import myImg from "../Assets/svg/avatar.svg";
import myHeart from "../Assets/svg/we-heart-it.svg";
import { useLocation } from 'react-router-dom';
import { IoDocumentAttachOutline } from "react-icons/io5";
import { SiFuturelearn } from "react-icons/si";
import { FaLaptopCode, FaBriefcase, FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "../theme/useTheme";
import { GrDocumentDownload } from "react-icons/gr";
import LikeCounter from "./likeCounter";
import { PiHandHeartFill } from "react-icons/pi";
import { TbHeartFilled } from "react-icons/tb";
import { BsEnvelopePaperHeart } from "react-icons/bs";
import { BsBalloonHeartFill } from "react-icons/bs";
import ToolTip from "./Tooltip/Tooltip";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FaSquareThreads } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import ThankyouFormPopup from "./Popups/Thankyou-form-popup"
import { CgCloseO } from "react-icons/cg";
import { VscCloseAll } from "react-icons/vsc";
import { IoMdCloseCircle } from "react-icons/io";
import { AiTwotoneCloseCircle } from "react-icons/ai";
import { LuShieldClose } from "react-icons/lu";
import { FaYoutube } from "react-icons/fa";

function NavBar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const path = location.pathname.slice(1) ? location.pathname.slice(1) : "home";
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isThankOpen, setIsThankOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(path);
  const [formData, setFormData] = useState({
    name: '',
  });
  const [toolTipOne, setToolTipOne] = useState({
    default: true,
    text: "Hello, I hope you find me likable 🙋‍♂️",
    users: null
  });
  const [toolTipTwo, setToolTipTwo] = useState({
    default: false,
    text: "Likes from Friends",
    users: [
      {
        "date": "2024-05-08T17:34:07.281Z",
        "name": "Sameer Mohammad"
      }
    ]
  });
  const [users, setUsers] = useState([]);
  const [liked, setLiked] = useState(localStorage.getItem('liked'));
  const [likedPerson, setlikedPerson] = useState(localStorage.getItem('likedPerson'));
  const [likesCounter, setlikesCounter] = useState(0);
  const popupRef = useRef(null);

  useEffect(() => {
    // Your method or logic to be executed when the path changes
    handleItemClick(path.indexOf("content-details") ? path : "tech-learning")

    // Cleanup function (if needed)
    return () => {
      // Any cleanup logic you want to perform when the component is unmounted
    };
  }, [path]);

  const fetchUserData = () => {
    axios.get('https://portfolio-be-neon.vercel.app/users')
      .then(response => {
        setUsers(response?.data);
        setlikesCounter(response?.data?.length)
        toolTipTwo.users = response?.data;
        setToolTipTwo(toolTipTwo);
      })
      .catch(error => {
        console.error('Error fetching users:', error);
      });
  }
  useEffect(() => {
    // Fetch users data from Express server when component mounts
    //https://portfolio-be-neon.vercel.app/users
    // axios.get('https://portfolio-be-neon.vercel.app/users')
    //   .then(response => {
    //     console.log(response.data);
    //     setUsers(response.data);
    //   })
    //   .catch(error => {
    //     console.error('Error fetching users:', error);
    //   });
    fetchUserData();
  }, []); // Empty dependency array ensures the effect runs only once

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        // Close or hide the popup here
        isOpen && closePopup();
        isThankOpen && isThankClose();
        
      }
    }

    // Add event listener when component mounts
    document.addEventListener('click', handleClickOutside);

    // Remove event listener when component unmounts
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  },); // Empty dependency array ensures the effect runs only once

  const openPopup = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top of the page
    setTimeout(() => {
      if (!liked && !isThankOpen) {
        // fetchUserData();
        setIsOpen(true);
      } else {
        setIsThankOpen(true);
      }
      document.body.classList.add('no-scroll'); // Add class to disable scrolling
    }, 1000); // Adjust the timeout duration as needed
    
  }

  const closePopup = (key) => {
    (key !== 'submit') && document.body.classList.remove('no-scroll'); // Remove class to enable scrolling
    setIsOpen(false);
  }

  const isThankClose = () => {
    setIsThankOpen(false);
    document.body.classList.remove('no-scroll'); // Remove class to enable scrolling
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Access form field values from formData state
    // console.log('Submitted values:', formData);
    // localStorage.setItem('liked', true);
    try {
      const response = await axios.post('https://portfolio-be-neon.vercel.app/users', { ...formData, date: new Date() });
      localStorage.setItem('liked', true);
      localStorage.setItem('likedPerson', formData?.name);
      setLiked(true);
      setlikedPerson(formData?.name);
      setIsThankOpen(true);
      fetchUserData();
    } catch (error) {
      console.error('Error:', error);
    }
    closePopup('submit');
  }

  function scrollHandler() {
    if (window.scrollY >= 20) {
      updateNavbar(true);
    } else {
      updateNavbar(false);
    }
  }

  const handleItemClick = (item) => {
    setSelectedItem(item);
    // Add any other logic you need when an item is clicked
  };

  window.addEventListener("scroll", scrollHandler);

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container className="mt-20">
        {/* import { PiHandHeartFill } from "react-icons/pi";
import { TbHeartFilled } from "react-icons/tb";
import { BsEnvelopePaperHeart } from "react-icons/bs";
import { BsBalloonHeartFill } from "react-icons/bs"; */}
        {/* <Navbar.Brand href="/" className="d-flex">
          <BsBalloonHeartFill className="heart" fill="red"/>
        </Navbar.Brand> */}
        <Navbar.Brand className="d-flex">
          <ToolTip toolTip={toolTipOne}>
            <img id="open-btn" src={myHeart} className="heart" alt="heart" onClick={openPopup} />
          </ToolTip>
        </Navbar.Brand>
        {(!liked && isOpen) && (
          // <ThankyouFormPopup />
          <div className="popup-container" id="popup-container" ref={popupRef}>
            <div className="popup">
              {/* <h1> {JSON.stringify(users)} </h1> */}
              <AiTwotoneCloseCircle onClick={closePopup} className='close-icon'/>
              {/* <span className="close-btn" onClick={closePopup}>&times;</span> */}
              <h2>Let Me Thank You</h2>
              <form id="popup-form" onSubmit={handleSubmit}>
                <label htmlFor="fname">Please Enter Your Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autocomplete="off"
                  required />
                <button className="thank-you-popup-button submit-btn" type="submit">Submit</button>
              </form>
            </div>
          </div>
        )}
        {likedPerson && liked && isThankOpen && (
          <div className="popup-container" id="popup-container" ref={popupRef}>
            <div className="thank-you-popup">
              <div>
              <AiTwotoneCloseCircle onClick={isThankClose} className='close-icon'/>
                {/* <span className="close-btn" onClick={isThankClose}>&times;</span> */}
                <h2>✨I'm truly grateful for your support, <b className="font-effect-neon">{likedPerson}</b>.</h2>
                {/* <h2 className="font-effect-neon">{formData.name}</h2> */}
                {/* <h2 className="font-effect-outline">{formData.name}</h2>
                <h2 className="font-effect-emboss">{formData.name}</h2>
                <h2 className="font-effect-shadow-multiple">{formData.name}</h2> */}
              </div>
              <div className="home-about-social col-md-12">
                {/* <h1>FIND ME ON</h1> */}
                <p>
                  Feel free to <b className="yellow">connect </b>with me
                </p>
                <ul className="home-about-social-links">
                  <li className="social-icons">
                    <a
                      href="https://www.instagram.com/iam_sameer_md_"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour popup-social-icons"
                    >
                      <AiFillInstagram />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://www.linkedin.com/in/babu-miya-mohammad/"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour popup-social-icons"
                    >
                      <FaLinkedinIn />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://github.com/babumiya435"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour popup-social-icons"
                    >
                      <AiFillGithub />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://www.youtube.com/channel/UCdmJ52LdmWRHCQN0h2rs4tA"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour popup-social-icons"
                    >
                      <FaYoutube />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://twitter.com/babumiyatcs"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour popup-social-icons"
                    >
                      <FaXTwitter />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://www.threads.net/@iam_sameer_md_"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour popup-social-icons"
                    >
                      <FaSquareThreads />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
        <Navbar.Brand className="d-flex">
          {/* <Navbar.Brand href="/console" className="d-flex"> */}
          {/* <img src={myImg} className="avatar" alt="avatar" /> */}
          <ToolTip toolTip={toolTipTwo}>
            <img id="open-btn" src={myImg} className="avatar" alt="avatar" />
          </ToolTip>
          <span className="notification-badge notification-badge--show ">
            <span aria-hidden="true" className="notification-badge__count ">{likesCounter}</span>
          </span>
        </Navbar.Brand>
        {/* <Navbar.Brand>
          <LikeCounter />
        </Navbar.Brand> */}
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" defaultActiveKey="#home">
            <Nav.Item className={`nav-item ${selectedItem === 'home' ? 'selected' : ''}`}
              onClick={() => handleItemClick('home')}>
              <Nav.Link as={Link} to="/" onClick={() => updateExpanded(false)}>
                <AiOutlineHome style={{ marginBottom: "2px" }} /> Home
              </Nav.Link>
            </Nav.Item>

            <Nav.Item className={`nav-item ${selectedItem === 'about' ? 'selected' : ''}`}
              onClick={() => handleItemClick('about')}>
              <Nav.Link
                as={Link}
                to="/about"
                onClick={() => updateExpanded(false)}
              >
                <AiOutlineUser style={{ marginBottom: "2px" }} /> About
              </Nav.Link>
            </Nav.Item>

            <Nav.Item className={`nav-item ${selectedItem === 'experience' ? 'selected' : ''}`}
              onClick={() => handleItemClick('experience')}>
              <Nav.Link
                as={Link}
                to="/experience"
                onClick={() => updateExpanded(false)}
              >
                <FaBriefcase style={{ marginBottom: "2px" }} /> Experience
              </Nav.Link>
            </Nav.Item>

            <Nav.Item className={`nav-item ${selectedItem === 'projects' ? 'selected' : ''}`}
              onClick={() => handleItemClick('projects')}>
              <Nav.Link
                as={Link}
                to="/projects"
                onClick={() => updateExpanded(false)}
              >
                <AiOutlineFundProjectionScreen
                  style={{ marginBottom: "2px" }}
                />{" "}
                Projects
              </Nav.Link>
            </Nav.Item>

            <Nav.Item className={`nav-item ${selectedItem === 'resume' ? 'selected' : ''}`}
              onClick={() => handleItemClick('resume')}>
              <Nav.Link
                as={Link}
                to="/resume"
                onClick={() => updateExpanded(false)}
              >
                <GrDocumentDownload style={{ marginBottom: "2px" }} /> Resume
              </Nav.Link>
            </Nav.Item>

            <Nav.Item className={`nav-item ${selectedItem === 'tech-learning' ? 'selected' : ''}`}
              onClick={() => handleItemClick('tech-learning')}>
              <Nav.Link
                as={Link}
                to="/tech-learning"
                onClick={() => updateExpanded(false)}
              >
                <FaLaptopCode style={{ marginBottom: "2px" }} /> Tech Learning
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                href=""
                target="_blank"
                rel="noreferrer"
              >
                <ImBlog style={{ marginBottom: "2px" }} /> Blogs
              </Nav.Link>
            </Nav.Item>
            <Nav.Item className="d-flex align-items-center">
              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? <FaSun /> : <FaMoon />}
              </button>
            </Nav.Item>
            <Nav.Item className="fork-btn">
              <Button
                href="https://github.com/babumiya435/"
                target="_blank"
                className="fork-btn-inner"
              >
                <CgGitFork style={{ fontSize: "1.2em" }} />{" "}
                <AiFillStar style={{ fontSize: "1.1em", fill: 'gold' }} />
              </Button>
            </Nav.Item>
            <Nav.Item className="fork-btn">
              <Button
                href="https://www.buymeacoffee.com/babumiyamohammad435"
                target="_blank"
                className="fork-btn-inner"
              >
                <CgCoffee style={{ fontSize: "1.2em" }} />{" "}
                <AiFillHeart style={{ fontSize: "1.1em", fill: 'red' }} />
              </Button>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
