/* =========================================================
   SAVOR & SPICE
   Vanilla JavaScript
   ========================================================= */


/* =========================
   ELEMENTS
   ========================= */

const header = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

const reservationForm =
  document.getElementById("reservation-form");

const formMessage =
  document.getElementById("form-message");

const dateInput =
  document.getElementById("date");


/* =========================
   STICKY HEADER
   ========================= */

function handleHeaderScroll() {

  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

}

window.addEventListener("scroll", handleHeaderScroll);


/* =========================
   MOBILE MENU
   ========================= */

function toggleMenu() {

  const isOpen = navMenu.classList.toggle("open");

  menuToggle.classList.toggle("open", isOpen);

  menuToggle.setAttribute(
    "aria-expanded",
    isOpen
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen
      ? "Close navigation menu"
      : "Open navigation menu"
  );

  document.body.style.overflow =
    isOpen ? "hidden" : "";

}

menuToggle.addEventListener(
  "click",
  toggleMenu
);


/* Close mobile menu after clicking link */

navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navMenu.classList.remove("open");
    menuToggle.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    document.body.style.overflow = "";

  });

});


/* =========================
   ACTIVE NAVIGATION
   ========================= */

const sections = document.querySelectorAll(
  "main section[id]"
);

const observerOptions = {
  root: null,
  rootMargin: "-30% 0px -60% 0px",
  threshold: 0
};

const sectionObserver = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        link.classList.remove("active");
      });

      const activeLink =
        document.querySelector(
          `.nav-link[href="#${entry.target.id}"]`
        );

      if (activeLink) {
        activeLink.classList.add("active");
      }

    });

  },
  observerOptions
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});


/* =========================
   SCROLL REVEAL
   ========================= */

const revealElements =
  document.querySelectorAll(".reveal");

const revealObserver =
  new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );


revealElements.forEach((element, index) => {

  /*
    Small stagger between elements that appear
    near each other.
  */

  element.style.transitionDelay =
    `${(index % 4) * 80}ms`;

  revealObserver.observe(element);

});


/* =========================
   SET MINIMUM DATE
   ========================= */

function setMinimumDate() {

  const today = new Date();

  const year =
    today.getFullYear();

  const month =
    String(today.getMonth() + 1)
      .padStart(2, "0");

  const day =
    String(today.getDate())
      .padStart(2, "0");

  dateInput.min =
    `${year}-${month}-${day}`;

}

setMinimumDate();


/* =========================
   RESERVATION FORM
   ========================= */

reservationForm.addEventListener(
  "submit",
  (event) => {

    event.preventDefault();

    /*
      Browser validation handles required fields,
      email formatting, etc.
    */

    if (!reservationForm.checkValidity()) {

      reservationForm.reportValidity();

      return;
    }


    const name =
      document.getElementById("name").value.trim();

    const date =
      document.getElementById("date").value;

    const time =
      document.getElementById("time").value;

    const guests =
      document.getElementById("guests").value;


    /*
      Convert date into a friendlier format.
    */

    const reservationDate =
      new Date(`${date}T12:00:00`);

    const formattedDate =
      reservationDate.toLocaleDateString(
        "en-US",
        {
          month: "long",
          day: "numeric",
          year: "numeric"
        }
      );


    formMessage.textContent =
      `Thank you, ${name}. Your request for ${guests} `
      + `on ${formattedDate} at ${time} has been received. `
      + `We'll confirm your reservation by email.`;


    formMessage.classList.add("show");


    /*
      Reset the form after submission.
      Keep the success message visible.
    */

    reservationForm.reset();

    setMinimumDate();


    /*
      Scroll the success message into view
      on smaller screens.
    */

    setTimeout(() => {

      formMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    }, 100);

  }
);


/* =========================
   ESCAPE KEY
   ========================= */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      navMenu.classList.contains("open")
    ) {

      navMenu.classList.remove("open");
      menuToggle.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );

      document.body.style.overflow = "";

    }

  }
);