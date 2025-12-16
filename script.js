// Filter functionality for bestseller section
document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(
    ".bestseller-section .product-card"
  );

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      // Filter products (in a real implementation, this would filter actual data)
      // For demo purposes, we'll just show/hide based on filter
      productCards.forEach((card) => {
        if (filterValue === "all") {
          card.style.display = "block";
          card.style.animation = "fadeIn 0.5s ease-in";
        } else {
          // In a real implementation, you'd check the product category
          // For now, we'll keep all visible but could add category data attributes
          card.style.display = "block";
          card.style.animation = "fadeIn 0.5s ease-in";
        }
      });
    });
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Collection scroll functionality (horizontal scroll on mouse drag)
  const collectionScroll = document.querySelector(".collection-scroll");
  if (collectionScroll) {
    let isDown = false;
    let startX;
    let scrollLeft;

    collectionScroll.addEventListener("mousedown", (e) => {
      isDown = true;
      collectionScroll.style.cursor = "grabbing";
      startX = e.pageX - collectionScroll.offsetLeft;
      scrollLeft = collectionScroll.scrollLeft;
    });

    collectionScroll.addEventListener("mouseleave", () => {
      isDown = false;
      collectionScroll.style.cursor = "grab";
    });

    collectionScroll.addEventListener("mouseup", () => {
      isDown = false;
      collectionScroll.style.cursor = "grab";
    });

    collectionScroll.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - collectionScroll.offsetLeft;
      const walk = (x - startX) * 2;
      collectionScroll.scrollLeft = scrollLeft - walk;
    });

    let touchStartX = 0;
    let touchScrollLeft = 0;

    collectionScroll.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].pageX - collectionScroll.offsetLeft;
      touchScrollLeft = collectionScroll.scrollLeft;
    });

    collectionScroll.addEventListener("touchmove", (e) => {
      if (!touchStartX) return;
      const x = e.touches[0].pageX - collectionScroll.offsetLeft;
      const walk = (x - touchStartX) * 2;
      collectionScroll.scrollLeft = touchScrollLeft - walk;
    });
  }

  let lastScroll = 0;
  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
    } else {
      header.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
    }

    lastScroll = currentScroll;
  });

  // Add fade-in animation for sections on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe all sections for fade-in effect
  document.querySelectorAll("section").forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(section);
  });

  // Product card hover effects
  const allProductCards = document.querySelectorAll(".product-card");
  allProductCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px)";
      this.style.transition = "transform 0.3s ease";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // Add CSS animation keyframes dynamically
  const style = document.createElement("style");
  style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
  document.head.appendChild(style);
});

// Search functionality (basic implementation)
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.querySelector(".search-bar input");
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        const searchTerm = this.value;
        if (searchTerm.trim() !== "") {
          console.log("Searching for:", searchTerm);
          // In a real implementation, this would trigger a search
          // window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
        }
      }
    });
  }

  // Mobile navbar toggle functionality
  const navbarToggle = document.getElementById("navbarToggle");
  const navbarMenu = document.getElementById("navbarMenu");

  if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener("click", function () {
      navbarMenu.classList.toggle("active");
      const icon = this.querySelector("i");
      if (navbarMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });

    // Close menu when clicking on a link
    const navLinks = navbarMenu.querySelectorAll("a");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        navbarMenu.classList.remove("active");
        const icon = navbarToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      const isClickInsideNav =
        navbarMenu.contains(event.target) ||
        navbarToggle.contains(event.target);
      if (!isClickInsideNav && navbarMenu.classList.contains("active")) {
        navbarMenu.classList.remove("active");
        const icon = navbarToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }
});
