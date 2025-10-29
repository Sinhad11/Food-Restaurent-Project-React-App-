import Avater from '../assets/Images/Avater.svg';
import Stars from '../assets/Images/Stars.svg';

const ClientTestimonials = () => {

  const reviewText = "There are many variatioof passages of Lorem Ipsum ava but the majority If you are going to use a passage of Lorem Ipsum, you need tasure there isn't anything embarrassinhidden in believable.";

  return (
    <section id="client_openion">
      <div className="client_review">


        <h1>What Our Clients Are Saying</h1>

        <div className="client_openion">
          <div className="Clients">


            <div className="grid-container">


              <div className="card">
                <div className="card-content-top">
                  <img src={Avater} alt="Avatar of Aleena White" className="main-image" />
                  <div className="text-content">
                    <h5>Aleena White</h5>
                    <p>Head of sales at Tesla</p>
                    <img src={Stars} alt="5 Star Rating" className="small-icon" />
                  </div>
                </div>
                <p className="bottom-text">{reviewText}</p>
              </div>


              <div className="card">
                <div className="card-content-top">
                  <img src={Avater} alt="Avatar of John Doe" className="main-image" />
                  <div className="text-content">
                    <h5>John Doe</h5>
                    <p>Marketing Director, Google</p>
                    <img src={Stars} alt="5 Star Rating" className="small-icon" />
                  </div>
                </div>
                <p className="bottom-text">{reviewText}</p>
              </div>


              <div className="card">
                <div className="card-content-top">
                  <img src={Avater} alt="Avatar of Fatima Khan" className="main-image" />
                  <div className="text-content">
                    <h5>Fatima Khan</h5>
                    <p>CEO, Innovatech</p>
                    <img src={Stars} alt="5 Star Rating" className="small-icon" />
                  </div>
                </div>
                <p className="bottom-text">{reviewText}</p>
              </div>


              <div className="card">
                <div className="card-content-top">
                  <img src={Avater} alt="Avatar of Ria Das" className="main-image" />
                  <div className="text-content">
                    <h5>Ria Das</h5>
                    <p>Chief Engineer, SpaceZ</p>
                    <img src={Stars} alt="5 Star Rating" className="small-icon" />
                  </div>
                </div>
                <p className="bottom-text">{reviewText}</p>
              </div>


              <div className="card">
                <div className="card-content-top">
                  <img src={Avater} alt="Avatar of Michael Chen" className="main-image" />
                  <div className="text-content">
                    <h5>Michael Chen</h5>
                    <p>Financial Analyst, JP Morgan</p>
                    <img src= {Stars} alt="5 Star Rating" className="small-icon" />
                  </div>
                </div>
                <p className="bottom-text">{reviewText}</p>
              </div>


              <div className="card">
                <div className="card-content-top">
                  <img src={Avater} alt="Avatar of David Lee" className="main-image" />
                  <div className="text-content">
                    <h5>David Lee</h5>
                    <p>Lead Developer, Netflix</p>
                    <img src= {Stars} alt="5 Star Rating" className="small-icon" />
                  </div>
                </div>
                <p className="bottom-text">{reviewText}</p>
              </div>


            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;
