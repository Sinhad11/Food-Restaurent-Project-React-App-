


import logo from '../../public/logo.svg';
import cart from '../assets/Images/Cart icon.svg';
import search from '../assets/Images/Search Icon.svg';

const Navbar = () => {
  return (
    <nav>
      <div className="container">
        <div className="main_menu">
          
          
          <div className="logo">
           
            <img src={logo} alt="logo" />
          </div>

       
          <div className="menu">
            <ul>
              <li><a href="https://www.instagram.com/riadahmed19/">Welcome</a></li>
              <li><a href="https://www.instagram.com/riadahmed19/">Our Menu</a></li>
              <li><a href="https://www.facebook.com/sinhad18">Franchise</a></li>
              <li><a href="https://www.facebook.com/sinhad18">Contact</a></li>
            </ul>
          </div>

          
          <div className="buttons">
            
       
            <button>
              <a href="https://www.instagram.com/riadahmed19/">
                <img src={cart} alt="cart" />
              </a>
            </button>
            
          
            <button>
              <a href="https://www.google.com/webhp">
                <img src={search } alt="search" />
              </a>
            </button>
            
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;