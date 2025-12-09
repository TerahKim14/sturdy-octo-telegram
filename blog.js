
// MOBILE NAVIGATION TOGGLE
// ----------------------------

const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

// Toggle visibility of mobile menu
menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// Auto-close menu when a link inside the mobile menu is clicked
document.querySelectorAll("#mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
    });
});


// ----------------------------
// SMOOTH SCROLL (for internal links)
// ----------------------------
const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");

        if (targetId.length > 1) {
            e.preventDefault();
            document.querySelector(targetId).scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});



// SIMPLE EMAIL SUBSCRIBE CHECK

const subscribeButton = document.querySelector("button[type='submit']");
const emailInput = document.querySelector("input[type='email']");

if (subscribeButton && emailInput) {
    subscribeButton.addEventListener("click", (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();

        if (email === "") {
            alert("Please enter your email.");
            return;
        }

        if (!validateEmail(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you for subscribing!");
        emailInput.value = "";
    });
}

// Email format validator
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}


// ----------------------------
// LIKE BUTTON FUNCTIONALITY
// ----------------------------

document.querySelectorAll(".like-button").forEach(button => {

    const likeIcon = button.querySelector("i");
    const likeCount = button.querySelector(".like-count");

    button.addEventListener("click", () => {

        let count = parseInt(likeCount.textContent);

        // If not liked → like it
        if (!button.classList.contains("liked")) {
            count++;
            likeCount.textContent = count;
            button.classList.add("liked");

            likeIcon.classList.remove("far");  // outline icon
            likeIcon.classList.add("fas", "text-red-500"); // solid + red
        } 
        else {
            // Already liked → unlike it
            count--;
            likeCount.textContent = count;
            button.classList.remove("liked");

            likeIcon.classList.add("far");
            likeIcon.classList.remove("fas", "text-red-500");
        }

    });
});


// ----------------------------
// COMMENT BUTTON FUNCTIONALITY
// ----------------------------
// COMMENT BUTTON – Show/Hide comment section
document.querySelectorAll(".comment-button").forEach(button => {
    button.addEventListener("click", () => {

        const postContainer = button.closest("div").parentElement; 
        const commentSection = postContainer.querySelector(".comment-section");

        // Toggle visibility
        commentSection.classList.toggle("hidden");
    });
});


// SUBMIT COMMENT FUNCTIONALITY
document.querySelectorAll(".submit-comment").forEach(button => {
    button.addEventListener("click", () => {

        const commentSection = button.closest(".comment-section");
        const input = commentSection.querySelector(".comment-input");
        const commentsList = commentSection.querySelector(".comments-list");
        const commentCount = commentSection.parentElement
            .querySelector(".comment-button .comment-count");

        const text = input.value.trim();

        if (text === "") return;

        // Create the comment box
        const newComment = document.createElement("div");
        newComment.classList.add("p-2", "bg-gray-100", "rounded");
        newComment.textContent = text;

        // Add to list
        commentsList.appendChild(newComment);

        // Increase comment count
        commentCount.textContent = parseInt(commentCount.textContent) + 1;

        // Clear input
        input.value = "";
    });
});


// Select the contact form
const contactForm = document.querySelector("form");

// Form submit event
contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent page reload

    // Get input values
    const name = contactForm.querySelector("input[type='text']").value.trim();
    const email = contactForm.querySelector("input[type='email']").value.trim();
    const subject = contactForm.querySelectorAll("input[type='text']")[1].value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    // Validate required fields
    if (name === "" || email === "") {
        alert("Please fill in the required fields: Name and Email.");
        return;
    }

    // OPTIONAL: Validate email format
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    // Display success message
    alert("Your message has been sent successfully! Thank you for contacting us.");

    // Clear form fields
    contactForm.reset();
});