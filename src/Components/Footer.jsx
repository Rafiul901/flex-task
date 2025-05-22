import React from 'react';
import logo from '../assets/logo1.jpg'
import fb from '../assets/fb.jpg'
import x from '../assets/x.png'
import yt from '../assets/download.png'

const Footer = () => {
    return (
       <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10 mt-10">
  <aside>
    <img className='w-16 h-16 rounded-xl' src={logo} alt="" />
    <p>
      <span className='font-bold text-xl text-cyan-400'> FlexTask</span>
      <br />
      Fueling the Future of Freelance
    </p>
  </aside>

  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover" href="#">Terms of Use</a>
    <a className="link link-hover" href="#">Privacy Policy</a>
    <a className="link link-hover" href="#">Cookie Policy</a>
  </nav>

  <nav>
    <h6 className="footer-title">Social</h6>
    <div className="grid grid-flow-col gap-4">
      <a href="https://www.facebook.com/rmamit.tajib" target="_blank" rel="noopener noreferrer" >
        <img className="w-8 rounded-full" src={fb} alt="Facebook" />
      </a>
      <a href="https://x.com/Curious093270" target="_blank" rel="noopener noreferrer">
        <img className="w-8 rounded-full" src={x} alt="X (Twitter)" />
      </a>
      <a href="https://www.youtube.com/@eccentric10" target="_blank" rel="noopener noreferrer">
        <img className="w-8 rounded-full" src={yt} alt="YouTube" />
      </a>
    </div>
  </nav>
</footer>
    );
};

export default Footer;
