   
      // FAQ accordion
      document.querySelectorAll("[data-faq-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const content = btn.parentElement.querySelector("[data-faq-content]");
          const icon = btn.querySelector("[data-faq-icon]");

          const isOpen = !content.classList.contains("hidden");

          // close all others
          document
            .querySelectorAll("[data-faq-content]")
            .forEach((el) => el.classList.add("hidden"));
          document
            .querySelectorAll("[data-faq-icon]")
            .forEach((ic) => (ic.textContent = "+"));

          // toggle current
          if (!isOpen) {
            content.classList.remove("hidden");
            icon.textContent = "–";
          } else {
            content.classList.add("hidden");
            icon.textContent = "+";
          }
        });
      });
    
