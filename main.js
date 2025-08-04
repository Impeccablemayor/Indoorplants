const navMenu = document.getElementById("nav-menu");
const hamburger = document.getElementById("hamburger");
const navLink = document.querySelectorAll(".nav-link");

/* ~~~~~~~~~~~ Toggle Button ~~~~~~~~~~~~~~~~*/
/* This allows the particular page to be shown when clicked on from the navbar hamburger*/
    navLink.forEach(link =>{
        link.addEventListener("click", () =>{
        navMenu.classList.toggle("left-[0]");
        hamburger.classList.toggle('ri-close-large-line')
        })
    });

    /* This part changes the hamburger sign form the previous to the one i just specified*/
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("left-[0]")
        hamburger.classList.toggle('ri-close-large-line')
    })

    /*~~~~~~~~~~~~~~~~~~~~~~ Show scroll up ~~~~~~~~~~~~*/
    const scrollUp = () => {
        const scrollUpBtn = document.getElementById("scroll-up")

        if (this.scrollY >= 250) {
            scrollUpBtn.classList.remove("-bottom-1/2")
            scrollUpBtn.classList.add("bottom-4")

        } else {
            scrollUpBtn.classList.add("-bottom-1/2")
            scrollUpBtn.classList.remove("bottom-4")
        }
    }

    window.addEventListener("scroll", scrollUp)

     /*~~~~~~~~~~~~~~~~~~~~~~ Show scroll up ~~~~~~~~~~~~*/
     const scrollHeader = () => {
        const header = document.getElementById("navbar")

        if (this.scrollY >= 50) {
            header.classList.add("border-b", "border-yellow-500")

        } else {
            header.classList.remove("border-b", "border-yellow-500")
        }
    }

    window.addEventListener("scroll", scrollHeader)

    /* ~~~~~~~~~~~ Swiper ~~~~~~~~~~~~~~~~*/
    const swiper = new Swiper('.swiper', {
        // Optional parameters
        speed:400,
        spaceBetween: 30,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false
        },
      
        // If we need pagination
        pagination: {
          el: '.swiper-pagination',
          clickable: true
        },
        grabCursor: true,
        breakpoints: {
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
      });

      /*~~~~~~~~~~~~~~~~~~~ Scroll sections active link ~~~~~~~~~~~*/

      /* we are doing this so that whenever a section is in use, the navbar should that contain the link to the particular section should give a deferent effect to indicate that the nav-link is active. */
      const activeLink = () =>{
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll(".nav-link")

            let current = "home"

            sections.forEach(section => {
                const sectionTop = section.offsetTop;

                if (this.scrollY >= sectionTop - 60) {
                    current = section.getAttribute("id")
                }
            })

            navLinks.forEach(item => {
                item.classList.remove("active")

                if(item.href.includes(current)){
                    item.classList.add("active")
                }
            })
      }

      window.addEventListener("scroll", activeLink)

      /*~~~~~~~~~~~~~~~~~~~ Scroll reveal  ~~~~~~~~~~~*/
      /* Go scrollrevealjs.org to get the api that helps with that. The apply ...*/

const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 300,
    reset: true
})

sr.reveal('.home__data, .about__top, .popular__top, .review__top .review_swiper, .footer__icon, .footer__content, .copy__right')
sr.reveal('.home__image', {delay:500, scale: 0.5})

sr.reveal('.service__card, .popular__card', {interval:100})

sr.reveal('.about__leaf', {delay: 1000, origin: "right"})
sr.reveal('.about__item__1-content, .about__item__2-image', {origin: "right"})
sr.reveal('.about__item__2-content, .about__item__1-image', {origin: "left"})

sr.reveal('.review_leaf, .footer__floral ', {delay: 1000, origin: "left"})