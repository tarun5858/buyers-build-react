import React, { useState, useEffect } from "react";
import "../assets/css/style.css";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import HomeForm from "../components/HomeForm";
import {
  handImage,
  villageIcon,
  shippingIcon,
  keyIcon,
  sliderImage,
  sliderImage1,
  carouselImage1,
  carouselImage2,
  carouselImage3,
  carouselicon,
  prehomeLogo,
  formIcon1,
  formIcon2,
  formIcon3,
  downArrow,
  upArrow,
  bothArrow,
  handImageMobile,
  handImageMobilehandimge
} from "../components/imagepath";



const HomeForm = () => {
  const [currentTab, setCurrentTab] = useState(1); // State to track the current tab
  const [selectedLayout, setSelectedLayout] = useState(""); // State to track the selected layout
  const [selectedLocation, setSelectedLocation] = useState(""); // State to track the selected location

  const nextPrevHeader = (step) => {
    setCurrentTab((prevTab) => {
      const newTab = prevTab + step;
      return newTab < 1 ? 1 : newTab > 2 ? 2 : newTab; // Ensure the tab stays between 1 and 2
    });
  };

  const [source] = useState("Buyers page");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    otherLocation: "", // Added to state for cleaner handling
    otherLayout: "", // Added to state for cleaner handling
  });
  const [errors, setErrors] = useState({});
  const validate = () => {
    const newErrors = {};
    console.log("Validating form data:", formData);

    // Validate name
    if (!formData.name.trim()) {
      console.log("Name is required");
      newErrors.name = "Name is required";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name should contain only letters and spaces";
    }

    // Validate location
    if (!selectedLocation) {
      newErrors.location = "Please select a location";
    } else if (
      selectedLocation === "Other" &&
      !formData.otherLocation?.trim()
    ) {
      newErrors.location = "Please specify the location";
    }

    // Validate layout
    if (!selectedLayout) {
      newErrors.layout = "Please select a layout";
    } else if (selectedLayout === "Other" && !formData.otherLayout?.trim()) {
      newErrors.layout = "Please specify the layout";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const validate1 = () => {
    console.log("Validating form data: validate1", formData);
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLayoutSelection = (value) => {
    setSelectedLayout(value); // Update the selected layout
  };

  const handleLocationSelection = (value) => {
    setSelectedLocation(value); // Update the selected location
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    if (!validate() || !validate1()) {
      console.error("Validation failed");
      return;
    }

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        selectedLocation: selectedLocation,
        otherLocation:
          selectedLocation === "Other" ? formData.otherLocation : "",
        selectedLayout: selectedLayout,
        otherLayout: selectedLayout === "Other" ? formData.otherLayout : "",
        source: source, // ADDED: Include source in payload
      };

      // 1. API Call
      const response = await axios.post(
        // "https://prehome-website-backend-service.onrender.com/submit-waitlist",
        "/submit-waitlist",
        payload
      );

      if (response.status === 200 || response.status === 201) {
        console.log("Success! Closing modal and redirecting...");

        // 2. FORCE HIDE MODAL
        const modalElement = document.getElementById("exampleModal");

        // Remove Bootstrap classes manually to ensure it disappears instantly
        modalElement.classList.remove("show");
        modalElement.style.display = "none";

        // Remove the dark backdrop that stays on the screen
        const backdrop = document.querySelector(".modal-backdrop");
        if (backdrop) {
          backdrop.remove();
        }

        // Restore scrolling to the body
        document.body.classList.remove("modal-open");
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";

        // 3. REDIRECT
        // Use a small timeout to ensure state updates don't block the browser redirect
        setTimeout(() => {
          window.location.href = "/thank-you";
        }, 100);
      }
    } catch (error) {
      console.error("Submission error:", error);
      // Add a simple user alert here if the API fails
      alert("Something went wrong. Please try again.");
    }
  };

  const handleFormSubmissionAndTracking = (e) => {
    // Check if the dataLayer exists before pushing (safety check)
    e.preventDefault();

    handleSubmit(e);

    const buttonName = "Keep Me Posted/Submit Lead Form";
    if (window.dataLayer) {
      window.dataLayer.push({
        event: "custom_button_click", // <--  This is the Custom Event name GTM must listen for
        button_name: buttonName, // Optional: Pass context like the button name
        page_path: window.location.pathname,
      });
      console.log(`DataLayer push: custom_button_click - ${buttonName}`); // For debugging
    }
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile(); // run on load
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  //   const StyledFormWrapper = styled.div`
  //   /* Tab and Step Logic */
  //   .tab,
  //   .tab1 {
  //     display: none;
  //   }

  //   .step,
  //   .step1 {
  //     height: 15px;
  //     width: 15px;
  //     margin: 0 2px;
  //     background-color: #bbbbbb;
  //     border: none;
  //     border-radius: 50%;
  //     display: inline-block;
  //     opacity: 0.5;
  //   }

  //   .step.active,
  //   .step1.active {
  //     opacity: 1;
  //   }

  //   .step.finish {
  //     background-color: #04aa6d;
  //   }

  //   /* Button styles */
  //   .location-btn,
  //   .location-btnTab1 {
  //     border: 1px solid #ccc;
  //     background: #f3f3f3;
  //     color: #333;
  //     transition: background 0.3s, border 0.3s, color 0.3s;
  //     margin: 5px;
  //     cursor: pointer;
  //     padding: 10px 20px; /* Added padding for visibility */
  //   }

  //   .location-btn:hover,
  //   .location-btnTab1:hover {
  //     background: #e0e0e0;
  //   }

  //   .location-btn.selected,
  //   .location-btnTab1.selected {
  //     border: 2px solid #007bff;
  //     background: #0086ad !important;
  //     color: #fff;
  //   }

  //   /* Input box styles */
  //   #otherLocation,
  //   #otherLocation2,
  //   #otherLocationTab1,
  //   #otherLocationTab12 {
  //     width: 100%;
  //     max-width: 300px;
  //     padding: 10px;
  //     border: 1px solid #ccc;
  //     transition: all 0.3s;
  //   }

  //   /* Floating CTA */
  //   .cta {
  //     position: fixed;
  //     bottom: 20px;
  //     right: 20px;
  //     padding: 10px 20px;
  //     background: #007bff;
  //     color: #fff;
  //     border: none;
  //     border-radius: 5px;
  //     cursor: pointer;
  //     display: none;
  //   }

  //   /* Responsive Design */
  //   @media (max-width: 576px) {
  //     .single-slide .slide-bg {
  //       background-image: url("./BgImage/compressed\ bg\ w_o\ hands.jpg") !important;
  //     }
  //     .handImage {
  //       display: block;
  //     }
  //   }
  // `;
  return (
    // <StyledFormWrapper>
    <div className="hero-contents">
      <div className="modal-content2">
        <div className="form-card mt-3">
          <form
            id="prehomeForm"
            // method="POST"
            onSubmit={handleFormSubmissionAndTracking}
          >
            <div className="modal-body">
              <div className="popuprow">
                {/* Tab 1 */}
                <div
                  className="tab"
                  style={{ display: currentTab === 1 ? "block" : "none" }}
                >
                  <div>
                    <h3
                      className="title-color2"
                      style={{
                        marginBottom: "5px",
                        fontSize: "20px",
                        fontWeight: "bold",
                        paddingTop: "0px",
                        marginTop: "0px",
                      }}
                      id="exampleModalLabel"
                    >
                      Join our waitlist
                    </h3>
                    <p
                      style={{
                        color: "#000",
                        fontSize: "14px",
                        paddingTop: "0px",
                        marginTop: "5px",
                      }}
                    >
                      Be the first to know about our upcoming homes near you!
                    </p>
                  </div>

                  {/* Name Input */}
                  <div className="col-md-12 " style={{textAlign:"left"}}>
                    <div className="mb-0">
                      <label htmlFor="last_name" style={{ textAlign: "left" }}>
                        Name
                      </label>
                      <input
                        type="text"
                        id="last_name"
                        name="name"
                        className="form-control form-box"
                        placeholder="Full Name"
                        value={formData.name}
                        // onChange={(e) =>
                        //   setFormData({ ...formData, name: e.target.value })
                        // }
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        style={{
                          borderColor: errors.name ? "red" : "#ced4da", // Change border color based on error
                        }}
                        required
                      />
                      {errors.name && (
                        <span style={{ color: "red", fontSize: "12px" }}>
                          {errors.name}
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Location Buttons */}
                  <div className="col-md-12 " style={{textAlign:"left"}}>
                      <label style={{ textAlign: "left" }}>
                        I’d like my new home in:
                      </label>
                    {/* <div className="row"> */}
                      <div
                        className="row"
                        role="group"
                        aria-label="Basic example"
                      >
                        <div className="col-12">
                          <button
                            type="button"
                            className="btn-group location-btn"
                            data-value="Golf Course Road"
                            onClick={() =>
                              handleLocationSelection("Golf Course Road")
                            }
                            style={{
                              
                              padding:`${isMobile ? "10px 10px" : "10px 12px"}`,
                              fontSize:`${isMobile ? "10px" : "14px"}`,
                              border:
                                selectedLocation === "Golf Course Road"
                                  ? "2px solid #007bff"
                                  : "1px solid #ccc",
                              backgroundColor:
                                selectedLocation === "Golf Course Road"
                                  ? "#0086AD"
                                  : "#f3f3f3",
                              color:
                                selectedLocation === "Golf Course Road"
                                  ? "#fff"
                                  : "#333",
                              transition: "all 0.3s",
                              margin: "3px",
                              cursor: "pointer",
                              borderRadius: "25px",
                            }}
                          >
                            Golf Course Road
                          </button>
                          <button
                            type="button"
                            className="btn-group location-btn"
                            data-value="Golf Course Extension Road"
                            onClick={() =>
                              handleLocationSelection(
                                "Golf Course Extension Road"
                              )
                            }
                            style={{
                              padding:`${isMobile ? "10px 10px" : "10px 12px"}`,
                              fontSize:`${isMobile ? "10px" : "14px"}`,
                              border:
                                selectedLocation ===
                                "Golf Course Extension Road"
                                  ? "2px solid #007bff"
                                  : "1px solid #ccc",
                              backgroundColor:
                                selectedLocation ===
                                "Golf Course Extension Road"
                                  ? "#0086AD"
                                  : "#f3f3f3",
                              color:
                                selectedLocation ===
                                "Golf Course Extension Road"
                                  ? "#fff"
                                  : "#333",
                              transition: "all 0.3s",
                              margin: "3px",
                              cursor: "pointer",
                              borderRadius: "25px",
                            }}
                          >
                            Golf Course Extension Road
                          </button>
                          <button
                            type="button"
                            className="btn-group location-btn"
                            data-value="Southern Peripheral Road"
                            onClick={() =>
                              handleLocationSelection(
                                "Southern Peripheral Road"
                              )
                            }
                            style={{
                              padding:`${isMobile ? "10px 10px" : "10px 12px"}`,
                              fontSize:`${isMobile ? "10px" : "14px"}`,
                              border:
                                selectedLocation === "Southern Peripheral Road"
                                  ? "2px solid #007bff"
                                  : "1px solid #ccc",
                              backgroundColor:
                                selectedLocation === "Southern Peripheral Road"
                                  ? "#0086AD"
                                  : "#f3f3f3",
                              color:
                                selectedLocation === "Southern Peripheral Road"
                                  ? "#fff"
                                  : "#333",
                              transition: "all 0.3s",
                              margin: "3px",
                              cursor: "pointer",
                              borderRadius: "25px",
                            }}
                          >
                            Southern Peripheral Road
                          </button>
                          <button
                            type="button"
                            className="btn-group location-btn"
                            data-value="Dwarka Expressway"
                            onClick={() =>
                              handleLocationSelection("Dwarka Expressway")
                            }
                            style={{
                              padding:`${isMobile ? "10px 10px" : "10px 12px"}`,
                              fontSize:`${isMobile ? "10px" : "14px"}`,
                              border:
                                selectedLocation === "Dwarka Expressway"
                                  ? "2px solid #007bff"
                                  : "1px solid #ccc",
                              backgroundColor:
                                selectedLocation === "Dwarka Expressway"
                                  ? "#0086AD"
                                  : "#f3f3f3",
                              color:
                                selectedLocation === "Dwarka Expressway"
                                  ? "#fff"
                                  : "#333",
                              transition: "all 0.3s",
                              margin: "3px",
                              cursor: "pointer",
                              borderRadius: "25px",
                            }}
                          >
                            Dwarka Expressway
                          </button>
                          <button
                            type="button"
                            className="btn-group location-btn"
                            data-value="Sohna Road"
                            onClick={() =>
                              handleLocationSelection("Sohna Road")
                            }
                            style={{
                              padding:`${isMobile ? "10px 10px" : "10px 12px"}`,
                              fontSize:`${isMobile ? "10px" : "14px"}`,
                              border:
                                selectedLocation === "Sohna Road"
                                  ? "2px solid #007bff"
                                  : "1px solid #ccc",
                              backgroundColor:
                                selectedLocation === "Sohna Road"
                                  ? "#0086AD"
                                  : "#f3f3f3",
                              color:
                                selectedLocation === "Sohna Road"
                                  ? "#fff"
                                  : "#333",
                              transition: "all 0.3s",
                              margin: "3px",
                              cursor: "pointer",
                              borderRadius: "25px",
                            }}
                          >
                            Sohna Road
                          </button>
                          <button
                            type="button"
                            className="btn-group location-btn"
                            data-value="Other"
                            onClick={() => handleLocationSelection("Other")}
                            style={{
                              padding:`${isMobile ? "10px 10px" : "10px 12px"}`,
                              fontSize:`${isMobile ? "12px" : "14px"}`,
                              border:
                                selectedLocation === "Other"
                                  ? "2px solid #007bff"
                                  : "1px solid #ccc",
                              backgroundColor:
                                selectedLocation === "Other"
                                  ? "#0086AD"
                                  : "#f3f3f3",
                              color:
                                selectedLocation === "Other" ? "#fff" : "#333",
                              transition: "all 0.3s",
                              margin: "5px",
                              cursor: "pointer",
                              borderRadius: "25px",
                            }}
                          >
                            Other
                          </button>
                        </div>
                      </div>
                      {/* Conditionally Render Input Field */}
                      {selectedLocation === "Other" && (
                        <input
                          type="text"
                          id="otherLocation"
                          name="otherLocation"
                          className="form-control mt-2"
                          placeholder="E.g., Golf Course Road"
                          value={formData.otherLocation || ""}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              otherLocation: e.target.value,
                            })
                          }
                          style={{
                            width: "55%", // Adjust the width as needed
                            marginLeft: "15px",
                            borderColor: errors.location ? "red" : "#ced4da",
                          }}
                        />
                      )}
                      {errors.location && (
                        <span style={{ color: "red", fontSize: "12px" }}>
                          {errors.location}
                        </span>
                      )}
                    {/* </div> */}
                  </div>
                  {/* Layout Buttons */}
                  <div className="col-md-12 " style={{textAlign:"left"}}>
                    <label style={{ textAlign: "left" }}>
                      I’d prefer my layout to be:
                    </label>
                    <div className="row gray-300 border-radius-50 rounded-3">
                      <div className="col-4">
                        <button
                          type="button"
                          className={`btn large-btn ${
                            selectedLayout === "2 BHK" ? "selected" : ""
                          }`}
                          data-value="2 BHK"
                          onClick={() => handleLayoutSelection("2 BHK")}
                          style={{
                            fontSize: "14px",
                            padding: "30px 40px",
                            background:
                              selectedLayout === "2 BHK"
                                ? "#ef9c00"
                                : "lightgrey",
                            borderRadius: "20px",
                            height: "100px",
                            width: "130px",
                            marginBottom: "10px",
                          }}
                        >
                          <img src={formIcon1} alt="" />
                          <span> BHK</span>
                        </button>
                      </div>
                      <div className="col-4">
                        <button
                          type="button"
                          className={`btn large-btn ${
                            selectedLayout === "3 BHK" ? "selected" : ""
                          }`}
                          data-value="3 BHK"
                          onClick={() => handleLayoutSelection("3 BHK")}
                          style={{
                            fontSize: "14px",
                            padding: "30px 40px",
                            background:
                              selectedLayout === "3 BHK"
                                ? "#ef9c00"
                                : "lightgrey",
                            borderRadius: "20px",
                            height: "100px",
                            width: "130px",
                            marginBottom: "10px",
                          }}
                        >
                          <img src={formIcon2} alt="" />
                          <span> BHK</span>
                        </button>
                      </div>
                      <div className="col-4">
                        <button
                          type="button"
                          className={`btn large-btn ${
                            selectedLayout === "Other" ? "selected" : ""
                          }`}
                          data-value="Other"
                          onClick={() => handleLayoutSelection("Other")}
                          style={{
                            fontSize: "14px",
                            padding: "30px 40px",
                            background:
                              selectedLayout === "Other"
                                ? "#ef9c00"
                                : "lightgrey",
                            borderRadius: "20px",
                            height: "100px",
                            width: "130px",
                            marginBottom: "10px",
                          }}
                        >
                          <img src={formIcon3} alt="" />
                          <span>Other</span>
                        </button>
                      </div>
                    </div>

                    {/* Conditionally Render Input Field */}
                    {selectedLayout === "Other" && (
                      <input
                        type="text"
                        id="otherPropertyType"
                        name="otherLayout"
                        className="form-control mt-2"
                        placeholder="E.g., 4BHK"
                        value={formData.otherLayout || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            otherLayout: e.target.value,
                          })
                        }
                        style={{
                          fontSize: "14px",
                          padding: "10px",
                          borderRadius: "10px",
                          marginTop: "10px",
                          borderColor: errors.layout ? "red" : "#ced4da",
                        }}
                      />
                    )}
                    <p
                      style={{
                        margin: "0",
                        color: "#7F7F7F",
                        fontSize: "12px",
                        fontWeight: "bold",
                        lineHeight: "1.2",
                      }}
                    >
                      We’re here to help you find the right home—your info stays
                      safe with us.
                    </p>
                    {errors.layout && (
                      <span style={{ color: "red", fontSize: "12px" }}>
                        {errors.layout}
                      </span>
                    )}
                  </div>
                </div>

                {/* Tab 2 */}
                <div
                  className="tab"
                  style={{
                    display: currentTab === 2 ? "block" : "none",
                    marginTop: "10px", // Reduced top margin
                    paddingTop: "0px",
                  }}
                >
                  <div>
                    <h3
                      className="title-color2"
                      style={{
                        marginBottom: "5px",
                        fontSize: "20px",
                        fontWeight: "bold",
                        marginTop: "0px",
                      }}
                      id="exampleModalLabel"
                    >
                      Tell us about yourself
                    </h3>
                    <p
                      className="title-color2"
                      style={{
                        color: "#000",
                        fontSize: "14px",
                        marginTop: "0px",
                      }}
                    >
                      Your details
                    </p>
                  </div>

                  {/* Phone Input */}
                  <div className="col-md-12 mt-3" style={{textAlign:"left"}}>
                    <label htmlFor="phone" style={{ textAlign: "left" }}>
                      Phone Number
                    </label>
                    <input
                      type="number"
                      id="phone"
                      name="phone"
                      className="form-control form-box"
                      placeholder="+91"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      style={{
                        borderColor: errors.phone ? "red" : "#ced4da", // Change border color based on error
                      }}
                      required
                    />
                    {errors.phone && (
                      <span style={{ color: "red", fontSize: "12px" }}>
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="col-md-12 mt-3" style={{textAlign:"left"}}>
                    <label htmlFor="email" style={{ textAlign: "left" }}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control form-box"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      style={{
                        borderColor: errors.email ? "red" : "#ced4da", // Change border color based on error
                      }}
                      required
                    />
                    {errors.email && (
                      <span style={{ color: "red", fontSize: "12px" }}>
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Additional Content */}
                  <label
                    style={{
                      fontSize: "12px",
                      marginLeft: "10px",
                      marginTop: "20px",
                      display: "block",
                    }}
                  >
                    By clicking on the button below, you agree to the
                    <a href="/privacypolicy" className="privacy-policy">
                      {" "}
                      privacy policy
                    </a>
                  </label>

                  <p
                    style={{
                      margin: "0",
                      color: "#7F7F7F",
                      fontSize: "12px",
                      fontWeight: "bold",
                      lineHeight: "1.2",
                    }}
                  >
                    Your details are private—we’ll only reach out with updates
                    that matter.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer d-flex justify-content-between">
              <button
                type="button"
                id="prevBtn"
                onClick={() => nextPrevHeader(-1)}
                style={{ display: currentTab === 1 ? "none" : "inline-block" }}
                className="theme-btn-form-btn btn-radius"
              >
                Previous
              </button>
              <button
                type="button"
                id="nextBtn"
                onClick={() => {
                  if (validate()) {
                    nextPrevHeader(1); // Redirect to the second page only if validation passes
                  }
                }}
                style={{ display: currentTab === 2 ? "none" : "inline-block" }}
                className="theme-btn-form-btn btn-radius"
              >
                Add me to the waitlist
              </button>
              <button
                type="submit"
                style={{ display: currentTab === 2 ? "inline-block" : "none" }}
                className="theme-btn-form-btn btn-radius"
                // onClick={handleFormSubmitAndTrack}
                // onClick={() => handleFormSubmissionAndTracking('Submit Lead Form')}
              >
                Keep me posted
              </button>
            </div>

            {/* Step Indicators */}
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <span
                className={`step ${currentTab === 1 ? "active" : ""}`}
              ></span>
              <span
                className={`step ${currentTab === 2 ? "active" : ""}`}
              ></span>
            </div>
            {/* Step Indicators */}
          </form>
        </div>
      </div>
    </div>
    // </StyledFormWrapper>
  );
};



const Home = () => {
  const [sliderValue, setSliderValue] = useState(50);

  const handleSliderChange = (e) => {
    setSliderValue(e.target.value);
  };
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile(); // run on load
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);


  return (
    <>
      <section
        className="hero-wrapper hero-1 text-center text-md-start"
        id="landing"
      >
        <div className="single-slide ">
          <div className="slide-bg bg-cover img-fluid " style={{backgroundImage:`url(${isMobile ? handImageMobile : handImage})`}}>
  
  </div>
        

          <div className="container container-lg px-0">
            <div className="row ">
              {/* Left Side: Text Content */}
              <div className="col-12 col-xxl-6 col-lg-6 col-sm-4">
                <div className="hero-contents pe-lg-3 text-center">
                  <h2 className="diff-color">
                    Move in now, <br />
                    <span style={{ color: "#ffff" }}>Fix your rent,</span>{" "}
                    <br />
                    Buy Later
                  </h2>
                </div>
              </div>

              <img
                className="handImage"
                // src={handImageMobilehandimge}
                src={isMobile ? handImageMobilehandimge : ""} 
                // src="./BgImage/hands png.png"
                alt="Hand graphic"
                style={{ height: "100%", width: "100%", padding: 0 }}
              />

              {/* Right Side: Form Card */}
              <div className="col-12 col-xxl-6 col-lg-6 col-sm-12">
                <HomeForm></HomeForm>
              </div>
            </div>
          </div>
        </div>

        <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
          <symbol
            viewBox="0 0 44 44"
            id="circle"
            fill="none"
            stroke="currentColor"
          >
            <circle r="20" cy="22" cx="22" id="quantechcircle" />
          </symbol>
        </svg>
      </section>

      <section className="about-wrapper section-padding bg-2" id="nextSection">
        <div className="container container-lg px-0">
          <div className="row align-items-center">
            <div className="row">
              <div className="col-12">
                <div
                  className="section-title text-center aos-item"
                  data-aos="flip-left"
                >
                  <h2 className="line5">
                    <b>3 easy steps to own your dream home</b>
                  </h2>
                  <p className=" text-center">
                    Let's embark on fulfilling your Dream together
                  </p>
                  <br />
                  <br />
                </div>
              </div>
            </div>
          </div>

          <div className="row align-items-center">
            <div className="col-md-4 text-center aos-item mt-1">
              <div className="section-color section-color-box mx-2">
                <div className="benefit-icon">
                  <span className="icons_1">
                    <img src={villageIcon} alt="Move in" />
                  </span>
                </div>
                <h3>Move in</h3>
                <p>
                  Choose a home of your choice and design it according to your
                  taste.
                </p>
              </div>
            </div>

            <div className="col-md-4 text-center aos-item mt-1">
              <div className="section-color section-color-box mx-2">
                <div className="benefit-icon">
                  <span className="icons_1">
                    <img src={shippingIcon} alt="Save" />
                  </span>
                </div>
                <h3>Save as you stay</h3>
                <p>
                  Start saving to buy this home with our exclusive pricing
                  model.
                </p>
              </div>
            </div>

            <div className="col-md-4 text-center aos-item mt-1">
              <div className="section-color section-color-box">
                <div className="benefit-icon">
                  <span className="icons_1">
                    <img src={keyIcon} alt="Buy" />
                  </span>
                </div>
                <h3>Buy when you are ready</h3>
                <p>
                  Buy when you are ready to own, with sound financial guidance
                  from our experts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-wrapper ">
        <div className="container container-lg px-0">
          <div className="col-12 mb-md-5 mb-sm-0">
            <div
              className="section-title text-center aos-item"
              data-aos="fade-down"
            >
              <h2 className="line5">
                <b>Transition into your new life</b>
              </h2>
            </div>
          </div>

          <div className="col-12 col-sm-12 text-center">
            <main>
              <div className="container1">
                <div
                  className="image-container1"
                  style={{ position: "relative" }}
                >
                  <img
                    className="image-before slider-image"
                    src={sliderImage}
                    alt="Before"
                    style={{ width: "100%", display: "block" }}
                  />
                  <img
                    className="image-after slider-image"
                    src={sliderImage1}
                    alt="After"
                    style={{
                      width: "100%",
                      display: "block",
                      position: "absolute",
                      top: 0,
                      left: 0,
                      clipPath: `inset(0 ${100 - sliderValue}% 0 0)`, // React Logic for slider
                    }}
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderValue}
                  onChange={handleSliderChange}
                  aria-label="Percentage of before photo shown"
                  className="slider"
                />
                <div
                  className="slider-line"
                  aria-hidden="true"
                  style={{ left: `${sliderValue}%` }}
                ></div>
                <div
                  className="slider-button"
                  aria-hidden="true"
                  style={{ left: `${sliderValue}%` }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="30"
                    height="30"
                    fill="currentColor"
                    viewBox="0 0 256 256"
                  >
                    <rect width="256" height="256" fill="none"></rect>
                    <line
                      x1="128"
                      y1="40"
                      x2="128"
                      y2="216"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    ></line>
                    <line
                      x1="96"
                      y1="128"
                      x2="16"
                      y2="128"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    ></line>
                    <polyline
                      points="48 160 16 128 48 96"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    ></polyline>
                    <line
                      x1="160"
                      y1="128"
                      x2="240"
                      y2="128"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    ></line>
                    <polyline
                      points="208 96 240 128 208 160"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="16"
                    ></polyline>
                  </svg>
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>

      <section className="about-wrapper1 section-padding container mb-50">
        <div className="container container-lg px-0">
          <h2 className="line5">
            <b>Hear it from the Prehomers</b>
          </h2>

          <div
            id="carouselExampleIndicators"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>

            <div className="carousel-inner">
              {/* Slide 1 */}
              <div className="carousel-item active">
                <div className="container container-lg">
                  <div className="row align-items-center">
                    <div className="col-xl-4 col-md-4">
                      <div
                        className="about-images mb-md-5 mb-sm-0 aos-item section-title"
                        data-aos="zoom-in"
                      >
                        <img
                          src={carouselImage1}
                          alt="Testimonial 1"
                          style={{
                            display: "inline-block",
                            width: "100%",
                            maxWidth: "500px",
                            borderRadius: "50% 50% 0 0",
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-xl-8 col-md-8 ps-xl-5">
                      <div
                        className=" list-style aos-item"
                        data-aos="zoom-in-left"
                      >
                        <img src={carouselicon} alt="Quote Icon" />
                        <p className="pb-3 pagrap text-justify">
                          Taking the plunge was still a huge leap of faith, but
                          now, months into the program, I can confidently say it
                          was one of the best decisions ever. I'm now living in
                          a beautiful 3 BHK apartment with a clear path to
                          ownership.
                        </p>
                      </div>
                      <p
                        style={{
                          color: "#007fad",
                          fontWeight: "bold",
                          textAlign: "left",
                        }}
                      >
                        Annu S, Prehomer since 2023
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 2 */}
              <div className="carousel-item">
                <div className="container container-lg">
                  <div className="row align-items-center">
                    <div className="col-xl-4 col-md-4">
                      <div
                        className="about-images mb-md-5 mb-sm-0 aos-item section-title"
                        data-aos="zoom-in"
                      >
                        <img
                          src={carouselImage2}
                          alt="Testimonial 2"
                          style={{
                            display: "inline-block",
                            width: "100%",
                            maxWidth: "500px",
                            borderRadius: "50% 50% 0 0",
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-xl-8 col-md-8 ps-xl-5">
                      <div
                        className=" list-style aos-item"
                        data-aos="zoom-in-left"
                      >
                        <img src={carouselicon} alt="Quote Icon" />
                        <p className="pb-3 pagrap text-justify">
                          The photographs stored on our hard drive now hang
                          proudly on the walls we won’t have to return to a
                          landlord. After ten years, we’ve finally achieved our
                          dream, thanks to the support of PreHome.
                        </p>
                      </div>
                      <p
                        style={{
                          color: "#007fad",
                          fontWeight: "bold",
                          textAlign: "left",
                        }}
                      >
                        Abhishek S, Prehomer since 2023
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 3 */}
              <div className="carousel-item">
                <div className="container container-lg">
                  <div className="row align-items-center">
                    <div className="col-xl-4 col-md-4">
                      <div
                        className="about-images mb-md-5 mb-sm-0 aos-item section-title"
                        data-aos="zoom-in"
                      >
                        <img
                          src={carouselImage3}
                          alt="Testimonial 3"
                          style={{
                            display: "inline-block",
                            width: "100%",
                            maxWidth: "500px",
                            borderRadius: "50% 50% 0 0",
                          }}
                        />
                      </div>
                    </div>
                    <div className="col-xl-8 col-md-8 ps-xl-5">
                      <div
                        className=" list-style aos-item"
                        data-aos="zoom-in-left"
                      >
                        <img src={carouselicon} alt="Quote Icon" />
                        <p className="pb-3 pagrap text-justify">
                          The locked-in future value of the home protects me
                          from market fluctuations, allowing me to plan my
                          finances meticulously.
                        </p>
                      </div>
                      <p
                        style={{
                          color: "#007fad",
                          fontWeight: "bold",
                          textAlign: "left",
                        }}
                      >
                        Manisha B, Prehomer since 2024
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </section>

      <section className="about-wrapper section-padding">
        <div className="container container-lg px-0">
          <div className="text-center">
            <h2 className="line5">
              <b>Prehome has got you covered</b>
            </h2>
          </div>

          <div className="row align-items-center column-reverse">
            <div className="col-xl-12 col-md-12 ps-xl-5 col-sm-12 ion-title">
              <div className="col-12 col-sm-12">
                {/* Header Row */}
                <div className="row text-center">
                  <div className="col-md-4 col-sm-12"></div>
                  <div className="col-md-8 col-sm-12">
                    <div className="row">
                      <div className="col-4 col-sm-4">
                        <h5 className="heading">Traditional Homeownership</h5>
                      </div>
                      <div className="col-4 col-sm-4">
                        <h5 className="heading">Renting</h5>
                      </div>
                      <div className="col-4 col-sm-4 logo-1">
                        <div className="logo-3">
                          <img src={prehomeLogo} alt="Prehome Logo" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Financial Category */}
                <div className="row">
                  <div className="col-12 favcolor">
                    <h5 className="favcolor">Financial</h5>
                  </div>
                </div>

                {/* Upfront Costs Row */}
                <div className="row">
                  <div className="col-md-4 col-sm-12 tablecolor">
                    <h5 className="heading1 pt-3">
                      Upfront and Recurring Costs
                    </h5>
                  </div>
                  <div className="col-md-8 col-sm-12">
                    <div className="row text-center">
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={downArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">20% down payment and EMI</p>
                      </div>
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Monthly Rentals and Security Deposit
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 logo-2 pt-3">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="lineing">
                          Monthly Rentals and Security Deposit
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="underline1"></div>

                {/* Capital Appreciation Row */}
                <div className="row">
                  <div className="col-md-4 col-sm-12 tablecolor">
                    <h5 className="heading1">Capital Appreciation</h5>
                  </div>
                  <div className="col-md-8 col-sm-12">
                    <div className="row text-center">
                      <div className="col-4 col-sm-4 pt-2">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Gains belong to the owner
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 pt-2">
                        <div className="iconarrow">
                          <img src={downArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">No gains for the renter</p>
                      </div>
                      <div className="col-4 logo-2 col-sm-4 pt-2">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="lineing">Gains belong to the prehomer</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="underline1"></div>

                {/* Market Fluctuations Row */}
                <div className="row">
                  <div className="col-md-4 col-sm-12 tablecolor">
                    <h5 className="heading1">Market Fluctuations</h5>
                  </div>
                  <div className="col-md-8 col-sm-12">
                    <div className="row text-center">
                      <div className="col-4 col-sm-4 pt-2">
                        <div className="iconarrow">
                          <img src={bothArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Cyclical, Prone to downward risk
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 pt-2">
                        <div className="iconarrow">
                          <img src={bothArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Cyclical, Prone to Upward risk
                        </p>
                      </div>
                      <div className="col-4 logo-2 col-sm-4 pt-2">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="lineing">
                          Balanced, not prone to market cycles
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Flexibility and Control Category */}
                <div className="row">
                  <div className="col-12 favcolor">
                    <h5 className="favcolor">Flexibility and Control</h5>
                  </div>
                </div>

                {/* Flexibility Row */}
                <div className="row">
                  <div className="col-md-4 col-sm-12 tablecolor">
                    <h5 className="heading1 pt-3">Flexibility</h5>
                  </div>
                  <div className="col-md-8 col-sm-12">
                    <div className="row text-center">
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={downArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Offers least flexibility while moving out
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Offers full flexibility while moving out
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 pt-3 logo-2">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Offers ownership as well as flexibility
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="underline1"></div>
                {/* Risk Mitigation and Stability Row */}
                <div className="row">
                  <div className="col-md-4 col-sm-12 tablecolor">
                    <h5 className="heading1 pt-3">
                      Risk Mitigation and Stability
                    </h5>
                  </div>
                  <div className="col-md-8 col-sm-12">
                    <div className="row text-center">
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Owner has the option to sell
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={downArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Renter can be asked to leave anytime
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 pt-3 logo-2">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Price and tenure locked on day 1
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="underline1"></div>

                {/* Risk Mitigation and Stability Row */}
                <div className="row">
                  <div className="col-md-4 col-sm-12 tablecolor">
                    <h5 className="heading1 pt-3">Building Savings</h5>
                  </div>
                  <div className="col-md-8 col-sm-12">
                    <div className="row text-center">
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={downArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">No time to accumulate</p>
                      </div>
                      <div className="col-4 col-sm-4 pt-3">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">
                          Renter can be asked to leave anytime
                        </p>
                      </div>
                      <div className="col-4 col-sm-4 pt-3 logo-2">
                        <div className="iconarrow">
                          <img src={upArrow} alt="" className="arrows" />
                        </div>
                        <p className="pb-3 lineing">Building savings and</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="underline1"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-wrapper section-padding pt-5">
        <div className="container container-lg px-0">
          <div className="row">
            <div className="col-md-6">
              <h2 className="pt-4 line6">
                <b>Your questions,answered.</b>
              </h2>
            </div>
            <div className="col-md-6">
              <div className="accordion" id="accordionExample">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseOne"
                      aria-expanded="true"
                      aria-controls="collapseOne"
                    >
                      How does Prehome enable homeownership?
                    </button>
                    {/* <FontAwesomeIcon icon="plus" /> */}
                  </h2>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse "
                    aria-labelledby="headingOne"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      Prehome enables you to move into your dream home today as
                      a renter through a financially beneficial rental plan over
                      a tenure of two years and thereafter convert to a
                      fully-eligible homeowner.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingTwo">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      What differentiates Prehome?
                    </button>
                  </h2>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingTwo"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      The Prehome program offers the benefit of locking in the
                      property's value on day one, allowing the benefits of
                      capital appreciation to flow to you when you are ready to
                      buy the house after the tenure. During the rental period,
                      customers can build up their savings in order to have the
                      ability to buy the home when they are ready at the end of
                      the tenure.
                    </div>
                  </div>
                </div>

                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingThree">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseThree"
                      aria-expanded="false"
                      aria-controls="collapseThree"
                    >
                      How does the rent-to-own program work?
                    </button>
                  </h2>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingThree"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      PreHome's rent-to-own program allows customers to rent a
                      ready-to-move-in apartment with the option to purchase it
                      after the rental period is over. The program enables you
                      to chalk out a clear financial path to homeownership from
                      day one of onboarding.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Home;
