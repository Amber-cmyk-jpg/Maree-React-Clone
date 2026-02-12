import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import myImg from "./assets/image1.jpg";
import myImg2 from "./assets/image2.jpg";
import myImg3 from "./assets/image3.jpg";
import myImg4 from "./assets/image4.jpg";
import myImg5 from "./assets/image5.jpg";
import myImg6 from "./assets/image6.jpg";
import myImg7 from "./assets/image7.jpg";
import myImg8 from "./assets/image8.jpg";
import myImg9 from "./assets/image9.jpg";

import bg1 from "./assets/bgmar1.png";
import bg2 from "./assets/bigleafbg.png";
import bg3 from "./assets/cloudbg.png";
import bg4 from "./assets/cyclebg.png";
import bg5 from "./assets/greencloudbg.png";
import bg6 from "./assets/leaf2bg.png";
import bg7 from "./assets/leaf3bg.png";
import bg8 from "./assets/leaf4bg.png";
import bg9 from "./assets/pinkdotbg.png";
import bg10 from "./assets/h3leaf.png";
import bg11 from "./assets/butterflybg.png";

import img2h3 from "./assets/h3leafright.png";
import img3h3 from "./assets/h3petal.png";
import img4h3 from "./assets/h3letter.png";
import img5h3 from "./assets/h3man.png";
import img6h3 from "./assets/h3fly.png";
import img7h3 from "./assets/h3bird.png";
import img8h3 from "./assets/h3leafsmall.png";

import logo from "./assets/logo-maree.png";

import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import "./header.css";

function Header() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 50,
    });
  }, []);

  const handleMouseEnter = (e) => {
    const btn = e.currentTarget;
    const fill = btn.querySelector(".fill-layer");
    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    fill.style.left = `${x}px`;
    fill.style.top = `${y}px`;
  };

  return (
    <>
      <div className="hero1">
        <img data-aos="fade-left" src={bg1} className="bg bird" alt="" />
        <img src={bg2} className="bg leaf-2" alt="" />
        <img data-aos="fade-down" src={bg3} className="bg cloud-1" alt="" />
        <img data-aos="fade-right" src={bg4} className="bg cycle" alt="" />
        <img data-aos="fade-down" src={bg5} className="bg cloud-2" alt="" />
        <img data-aos="fade-left" src={bg6} className="bg leaf-3" alt="" />
        <img data-aos="fade-left" src={bg7} className="bg leaf-4" alt="" />
        <img data-aos="fade-right" src={bg8} className="bg leaf-5" alt="" />
        <img data-aos="fade-left" src={bg10} className="bg leaf-skin" alt="" />
        <img src={bg9} className="bg dot" alt="" />
        <img src={bg9} className="bg dot2" alt="" />
        <img src={bg9} className="bg dot3" alt="" />
        <img src={bg9} className="bg dot4" alt="" />
        <img data-aos="fade-down" src={bg11} className="bg fly" alt="" />

        <div className="texth1">
          <h1 className="logotext">
            <img src={logo} alt="logo" className="logo-img" />

            <svg className="loader-butterfly" viewBox="0 0 100 100">
              <path
                className="wing left-wing"
                d="M30 80 Q 5 60 20 20 Q 70 30 30 80 Z"
                fill="#F08080"
              />
              <path
                className="wing right-wing"
                d="M30 80 Q 60 95 90 80 Q 60 30 30 80 Z"
                fill="#F08080"
                opacity="0.9"
              />
            </svg>
          </h1>

          <p className="subText">
            Welcome to Marée, a brand new illustration & design portfolio just
            waiting for your work to start populating its templates!
          </p>

          <button className="hero3-btn" onMouseEnter={handleMouseEnter}>
            <span className="fill-layer"></span>
            <span className="btn-text">PURCHASE</span>
          </button>
        </div>
      </div>

      <div className="layout">
        {[myImg2, myImg, myImg3].map((img, i) => (
          <Card key={i} style={{ border: "none", backgroundColor: "transparent" }}>
            <div className="main-card">
              <img className="card-img" src={img} alt="" />
            </div>
          </Card>
        ))}
      </div>

      <div className="hero3">
        <img data-aos="fade-right" src={img2h3} className="h3-2" alt="" />
        <img data-aos="fade-right" src={img3h3} className="h3-3" alt="" />
        <img data-aos="fade-down" src={img4h3} className="h3-4" alt="" />
        <img src={img5h3} className="h3-5" alt="" />
        <img data-aos="fade-down" src={img6h3} className="h3-6" alt="" />
        <img data-aos="fade-up" src={img7h3} className="h3-7" alt="" />
        <img data-aos="fade-up" src={img8h3} className="h3-8" alt="" />

        <div className="texth3">
          <p>
            Your new folio with a professional layout collection and quite a
            cheerful <span className="pers">personality!</span>
          </p>
        </div>

        <button className="hero3-btn" onMouseEnter={handleMouseEnter}>
          <span className="fill-layer"></span>
          <span className="btn-text">PURCHASE</span>
        </button>
      </div>
    </>
  );
}

export default Header;
