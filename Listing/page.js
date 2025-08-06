export default function Listing() {
  return (
    <>
      <html lang="en">
        <head>
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
          <meta name="description" content="" />
          <meta name="author" content="" />
          <link rel="preconnect" href="https://fonts.gstatic.com" />
          <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
          <title>Plot Listing Page</title>
          {/* Bootstrap core CSS */}
          <link href="vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet" />
          {/* Additional CSS Files */}
          <link rel="stylesheet" href="assets/css/fontawesome.css" />
          <link rel="stylesheet" href="assets/css/templatemo-plot-listing.css" />
          <link rel="stylesheet" href="assets/css/animated.css" />
          <link rel="stylesheet" href="assets/css/owl.css" />
          {/*
            TemplateMo 564 Plot Listing
            https://templatemo.com/tm-564-plot-listing
          */}
        </head>
        <body>
          {/* ***** Preloader Start ***** */}
          {/* <div id="js-preloader" className="js-preloader">
            <div className="preloader-inner">
              <span className="dot"></span>
              <div className="dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div> */}
          {/* ***** Preloader End ***** */}
          {/* ***** Header Area Start ***** */}
          <header className="header-area header-sticky wow slideInDown" data-wow-duration="0.75s" data-wow-delay="0s">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <nav className="main-nav">
                    {/* ***** Logo Start ***** */}
                    <a href="index.html" className="logo">
                    </a>
                    {/* ***** Logo End ***** */}
                    {/* ***** Menu Start ***** */}
                    <ul className="nav">
                      <li><a href="index.html">Home</a></li>
                      <li><a href="category.html">Category</a></li>
                      <li><a href="listing.html" className="active">Listing</a></li>
                      <li><a href="contact.html">Contact Us</a></li>
                      <li>
                        <div className="main-white-button">
                          <a href="#"><i className="fa fa-plus"></i> Add Your Listing</a>
                        </div>
                      </li>
                    </ul>
                    <a className="menu-trigger">
                      <span>Menu</span>
                    </a>
                    {/* ***** Menu End ***** */}
                  </nav>
                </div>
              </div>
            </div>
          </header>
          {/* ***** Header Area End ***** */}
          <div className="page-heading">
            <div className="container">
              <div className="row">
                <div className="col-lg-8">
                  <div className="top-text header-text">
                    <h6>Check Out Our Listings</h6>
                    <h2>Item listings of Different Categories</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="listing-page">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="naccs">
                    <div className="grid">
                      <div className="row">
                        <div className="col-lg-3">
                          <div className="menu">
                            <div className="first-thumb active">
                              <div className="thumb">
                                <span className="icon"><img src="assets/images/search-icon-01.png" alt="" /></span>
                                Apartments
                              </div>
                            </div>
                            <div>
                              <div className="thumb">
                                <span className="icon"><img src="assets/images/search-icon-02.png" alt="" /></span>
                                Food &amp; Life
                              </div>
                            </div>
                            <div>
                              <div className="thumb">
                                <span className="icon"><img src="assets/images/search-icon-03.png" alt="" /></span>
                                Cars
                              </div>
                            </div>
                            <div className="last-thumb">
                              <div className="thumb">
                                <span className="icon"><img src="assets/images/search-icon-04.png" alt="" /></span>
                                Traveling
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-9">
                          <ul className="nacc">
                            {/* first category listing of items */}
                            <li className="active">
                              <div>
                                <div className="col-lg-12">
                                  <div className="owl-carousel owl-listing">
                                    <div className="item">
                                      <div className="row">
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-01.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Sunshine Paradise Apartment</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $600 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-02.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Best one in this category</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $800 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-03.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Amazing Dj Party House</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $950 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="item">
                                      <div className="row">
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-01.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Sunshine Villa Condo</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $450 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-02.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Gaming Studio Units</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $550 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-03.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Amazing Party Villa</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $650 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* third page of first category */}
                                    <div className="item">
                                      <div className="row">
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-01.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Third Page Apartment</h4></a>
                                              <h6>by: Real Estate Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $600 to $950 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-02.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>New Gaming Townhouse</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $840 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-03.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Amazing Party Villa</h4></a>
                                              <h6>by: Real ESTATE Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $950 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                            {/* second category listing of items */}
                            <li>
                              <div>
                                <div className="col-lg-12">
                                  <div className="owl-carousel owl-listing">
                                    <div className="item">
                                      <div className="row">
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-04.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Food First page</h4></a>
                                              <h6>by: Food Delivery</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $600 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-05.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Food Item 2</h4></a>
                                              <h6>by: Food Delivery</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $540 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-03.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Food Item 3</h4></a>
                                              <h6>by: Food Delivery</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $720 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* second category second page */}
                                    <div className="item">
                                      <div className="row">
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-05.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>FOOD Second Page</h4></a>
                                              <h6>by: Food Delivery</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $420 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-04.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Best Food Item 5</h4></a>
                                              <h6>by: Food Delivery</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $450 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-03.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Amazing Food Item 6</h4></a>
                                              <h6>by: Food Delivery</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $500 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                            {/* third category first page */}
                            <li>
                              <div>
                                <div className="col-lg-12">
                                  <div className="owl-carousel owl-listing">
                                    <div className="item">
                                      <div className="row">
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-05.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Third Category First Page</h4></a>
                                              <h6>by: Sale Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $750 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-04.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="right-content align-self-center">
                                              <a href="#"><h4>Car Item 2</h4></a>
                                              <h6>by: Sale Agent</h6>
                                              <span className="price"><div className="icon"><img src="assets/images/listing-icon-01.png" alt="" /></div> $880 / month included tax</span>
                                              <span className="details">Details: <em>860 sq ft</em></span>
                                              <span className="info"><img src="assets/images/listing-icon-02.png" alt="" /> 2 Bedrooms<br /><img src="assets/images/listing-icon-03.png" alt="" /> 3 Bathrooms</span>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-lg-12">
                                          <div className="listing-item">
                                            <div className="left-image">
                                              <a href="#"><img src="assets/images/listing-03.jpg" alt="" /></a>
                                              <div className="hover-content">
                                                <div className="main-white-button">
                                                  <a href="contact.html"><i className="fa fa-eye"></i> Contact Now</a>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* SCRIPTS ARE MISSING - you should add the script tags for Bootstrap, jQuery, etc., here. */}
        </body>
      </html>
    </>
  );
}