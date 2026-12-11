// --- Yoga session data ---
// Stores each yoga session in day order, with the earliest session first on each day.
const sessions = [
    { style: "hatha", name: "Hatha Yoga", level: "Beginner", dayOrder: 1, date: "Monday 1st March", dateISO: "2027-03-01", time: "07:00", status: "available" },
    { style: "ashtanga", name: "Ashtanga Yoga", level: "Intermediate", dayOrder: 1, date: "Monday 1st March", dateISO: "2027-03-01", time: "18:00", status: "booked" },
    { style: "yin", name: "Yin Yoga", level: "All Levels", dayOrder: 1, date: "Monday 1st March", dateISO: "2027-03-01", time: "19:30", status: "available" },
    { style: "hatha", name: "Hatha Yoga", level: "All Levels", dayOrder: 2, date: "Tuesday 2nd March", dateISO: "2027-03-02", time: "12:00", status: "available" },
    { style: "ashtanga", name: "Ashtanga Yoga", level: "Advanced", dayOrder: 2, date: "Tuesday 2nd March", dateISO: "2027-03-02", time: "18:00", status: "available" },
    { style: "restorative", name: "Restorative Yoga", level: "All Levels", dayOrder: 3, date: "Wednesday 3rd March", dateISO: "2027-03-03", time: "09:00", status: "available" },
    { style: "yin", name: "Yin Yoga", level: "Intermediate", dayOrder: 3, date: "Wednesday 3rd March", dateISO: "2027-03-03", time: "18:30", status: "booked" },
    { style: "hatha", name: "Hatha Yoga", level: "Beginner", dayOrder: 4, date: "Thursday 4th March", dateISO: "2027-03-04", time: "07:30", status: "available" },
    { style: "ashtanga", name: "Ashtanga Yoga", level: "Intermediate", dayOrder: 4, date: "Thursday 4th March", dateISO: "2027-03-04", time: "18:00", status: "booked" },
    { style: "yin", name: "Yin Yoga", level: "All Levels", dayOrder: 5, date: "Friday 5th March", dateISO: "2027-03-05", time: "12:00", status: "available" },
    { style: "hatha", name: "Hatha Yoga", level: "Advanced", dayOrder: 5, date: "Friday 5th March", dateISO: "2027-03-05", time: "17:30", status: "available" },
    { style: "ashtanga", name: "Ashtanga Yoga", level: "Beginner", dayOrder: 6, date: "Saturday 6th March", dateISO: "2027-03-06", time: "09:00", status: "available" },
    { style: "restorative", name: "Restorative Yoga", level: "All Levels", dayOrder: 6, date: "Saturday 6th March", dateISO: "2027-03-06", time: "11:00", status: "booked" },
    { style: "yin", name: "Yin Yoga", level: "Intermediate", dayOrder: 6, date: "Saturday 6th March", dateISO: "2027-03-06", time: "15:00", status: "available" },
    { style: "hatha", name: "Hatha Yoga", level: "All Levels", dayOrder: 7, date: "Sunday 7th March", dateISO: "2027-03-07", time: "09:30", status: "available" },
    { style: "restorative", name: "Restorative Yoga", level: "All Levels", dayOrder: 7, date: "Sunday 7th March", dateISO: "2027-03-07", time: "17:00", status: "available" }
].sort((first, second) => first.dayOrder - second.dayOrder || first.time.localeCompare(second.time));

// --- Timetable setup ---
// Lists the days of the week and finds the timetable, class cards and filter controls.
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const timetableBody = document.getElementById("timetable-body");
const classGrid = document.querySelector(".class-grid");
const classCards = document.querySelectorAll(".class-card");
const timetableSection = document.getElementById("timetable");
const filterButtons = document.querySelectorAll(".timetable-filter");
const filterStatus = document.getElementById("filter-status");
const dayFilter = document.getElementById("day-filter");
const availabilityFilter = document.getElementById("availability-filter");
const resetButton = document.getElementById("reset-filters");
const emptyMessage = document.getElementById("filter-empty");
// --- Contact feedback setup ---
const contactButtons = document.querySelectorAll(".contact-button");
const contactFeedback = document.getElementById("contact-feedback");
const dismissContactFeedback = document.getElementById("contact-feedback-dismiss");
// --- Booking dialog setup ---
const bookingDialog = document.getElementById("booking-dialog");
const bookingDialogClose = document.getElementById("booking-dialog-close");
const bookingForm = document.getElementById("booking-form");
const bookingFullName = document.getElementById("booking-full-name");
const bookingFullNameError = document.getElementById("booking-full-name-error");
const bookingEmail = document.getElementById("booking-email");
const bookingEmailError = document.getElementById("booking-email-error");
const bookingClassName = document.getElementById("booking-class-name");
const bookingClassLevel = document.getElementById("booking-class-level");
const bookingClassDate = document.getElementById("booking-class-date");
const bookingClassTime = document.getElementById("booking-class-time");
const bookingDialogSummary = document.getElementById("booking-dialog-summary");
// --- Booking confirmation setup ---
const bookingConfirmation = document.getElementById("booking-confirmation");
const bookingConfirmationClass = document.getElementById("booking-confirmation-class");
const bookingConfirmationDate = document.getElementById("booking-confirmation-date");
const bookingConfirmationTime = document.getElementById("booking-confirmation-time");
const bookingConfirmationMessage = document.getElementById("booking-confirmation-message");
const bookingConfirmationNotice = document.getElementById("booking-confirmation-notice");
const bookingBackToSchedule = document.getElementById("booking-back-to-schedule");
// --- Site navigation setup ---
const siteNavigation = document.querySelector(".site-nav__inner");
const siteNavigationToggle = document.getElementById("site-nav-toggle");
const siteNavigationMenu = document.getElementById("primary-navigation");
const siteNavigationIcon = siteNavigationToggle.querySelector("i");
// --- Filter and booking state ---
let activeClassFilter = "all";
let bookingTrigger = null;
const bookingLabels = {
    available: "Spaces Available",
    booked: "Fully Booked"
};

// --- Mobile menu behaviour ---
function setSiteNavigationOpen(isOpen) {
    siteNavigation.classList.toggle("is-open", isOpen);
    siteNavigationToggle.setAttribute("aria-expanded", String(isOpen));
    siteNavigationToggle.setAttribute("aria-label", isOpen ? "Close main menu" : "Open main menu");
    siteNavigationIcon.classList.toggle("fa-bars", !isOpen);
    siteNavigationIcon.classList.toggle("fa-times", isOpen);
}

// --- Time formatting ---
function formatTime(time) {
    const [hour, minute] = time.split(":").map(Number);
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${String(minute).padStart(2, "0")} ${period}`;
}

// --- Opening the booking dialog ---
// Opens the booking form with the selected class details and focuses the full name field.
function openBookingDialog(trigger) {
    if (trigger.disabled) {
        return;
    }

    resetBookingForm();
    bookingTrigger = trigger;
    bookingClassName.textContent = trigger.dataset.sessionName;
    bookingClassLevel.textContent = trigger.dataset.sessionLevel;
    bookingClassDate.textContent = trigger.dataset.sessionDate;
    bookingClassTime.textContent = formatTime(trigger.dataset.sessionTime);
    bookingDialog.showModal();
    bookingFullName.focus();
}

// --- Booking form errors and reset ---
function setBookingFieldError(input, errorElement, message) {
    errorElement.textContent = message;
    errorElement.hidden = message.length === 0;
    input.setAttribute("aria-invalid", String(message.length > 0));
}

function resetBookingForm() {
    bookingForm.reset();
    setBookingFieldError(bookingFullName, bookingFullNameError, "");
    setBookingFieldError(bookingEmail, bookingEmailError, "");
    bookingForm.hidden = false;
    bookingDialogSummary.hidden = false;
    bookingConfirmation.hidden = true;
    bookingDialog.setAttribute("aria-describedby", "booking-dialog-summary booking-demo-notice");
}

// --- Closing the booking dialog ---
function closeBookingDialog() {
    if (bookingDialog.open) {
        bookingDialog.close();
    }
}

// --- Timetable booking status ---
function addBookingStatus(cell, status) {
    const statusLabel = document.createElement("span");
    const statusClass = status === "booked" ? "booking-status--booked" : "booking-status--available";
    statusLabel.classList.add("booking-status", statusClass);
    statusLabel.textContent = bookingLabels[status];
    cell.appendChild(statusLabel);
}

// --- Timetable booking status and buttons ---
function addBookingButton(cell, session) {
    const button = document.createElement("button");
    button.className = "timetable-booking-button";
    button.type = "button";

    if (session.status === "booked") {
        button.disabled = true;
        button.textContent = "Fully Booked";
    } else {
        button.textContent = "Book a Class";
       
        button.dataset.sessionName = session.name;
        button.dataset.sessionLevel = session.level;
        button.dataset.sessionDate = session.date;
        button.dataset.sessionTime = session.time;
        button.setAttribute(
            "aria-label",
            `Book ${session.name}, ${session.level}, on ${session.date} at ${formatTime(session.time)}`
        );
    }

    cell.appendChild(button);
}

// --- Building the timetable rows ---
// Creates one row for each yoga session and adds it to the timetable.
function renderSessions() {
    sessions.forEach((session) => {
        const row = document.createElement("tr");
        row.dataset.class = session.style;
        row.dataset.day = weekdays[session.dayOrder - 1].toLowerCase();
        row.dataset.availability = session.status;
        row.classList.toggle("is-booked", session.status === "booked");

        const classCell = document.createElement("td");
        classCell.dataset.label = "Class";
        const className = document.createElement("strong");
        className.className = "timetable-class-name";
        className.textContent = session.name;
        const classLevel = document.createElement("span");
        classLevel.className = "timetable-class-level";
        classLevel.textContent = session.level;
        classCell.append(className, classLevel);

        const statusCell = document.createElement("td");
        statusCell.dataset.label = "Availability";
        addBookingStatus(statusCell, session.status);

        const dateCell = document.createElement("td");
        dateCell.dataset.label = "Day";
        const dateValue = document.createElement("time");
        dateValue.dateTime = session.dateISO;
        dateValue.textContent = session.date;
        dateCell.appendChild(dateValue);

        const timeCell = document.createElement("td");
        timeCell.dataset.label = "Time";
        const timeValue = document.createElement("time");
        timeValue.dateTime = session.time;
        timeValue.textContent = formatTime(session.time);
        timeCell.appendChild(timeValue);

        const bookingCell = document.createElement("td");
        bookingCell.dataset.label = "Booking";
        addBookingButton(bookingCell, session);

        row.append(classCell, statusCell, dateCell, timeCell, bookingCell);
        timetableBody.appendChild(row);
    });
}

// --- Applying timetable filters ---
// Shows rows that match the selected filters and displays the result count.
function applyFilters() {
    const selectedDay = dayFilter.value;
    const selectedAvailability = availabilityFilter.value;
    let visibleCount = 0;

    timetableBody.querySelectorAll("tr").forEach((row) => {
        const matchesClass = activeClassFilter === "all" || row.dataset.class === activeClassFilter;
        const matchesDay = selectedDay === "all" || row.dataset.day === selectedDay;
        const matchesAvailability = selectedAvailability === "all" || row.dataset.availability === selectedAvailability;
        row.hidden = !(matchesClass && matchesDay && matchesAvailability);
        if (!row.hidden) {
            visibleCount += 1;
        }
    });

    filterButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === activeClassFilter));
    });

    classCards.forEach((card) => {
        card.classList.toggle("is-selected", activeClassFilter !== "all" && card.dataset.classFilter === activeClassFilter);
    });

    filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "session" : "sessions"}`;
    emptyMessage.hidden = visibleCount !== 0;
}

// --- Class card clicks ---
// Filters by the clicked class style, resets the day and availability filters,
// and scrolls to the timetable.
function handleClassCardClick(event) {
    const card = event.target.closest(".class-card[data-class-filter]");
    if (!card) {
        return;
    }

    event.preventDefault();
    activeClassFilter = card.dataset.classFilter;
    dayFilter.value = "all";
    availabilityFilter.value = "all";
    applyFilters();
    timetableSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

renderSessions();
applyFilters();

// --- Timetable filter events ---
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeClassFilter = button.dataset.filter;
        applyFilters();
    });
});

dayFilter.addEventListener("change", applyFilters);
availabilityFilter.addEventListener("change", applyFilters);

resetButton.addEventListener("click", () => {
    activeClassFilter = "all";
    dayFilter.value = "all";
    availabilityFilter.value = "all";
    applyFilters();
});

// --- Booking dialog events ---
timetableBody.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const trigger = event.target.closest(".timetable-booking-button");
    if (trigger) {
        openBookingDialog(trigger);
    }
});

bookingDialogClose.addEventListener("click", closeBookingDialog);

bookingDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeBookingDialog();
});

bookingDialog.addEventListener("close", () => {
    resetBookingForm();
    if (bookingTrigger && bookingTrigger.isConnected && !bookingTrigger.disabled) {
        bookingTrigger.focus();
    }
    bookingTrigger = null;
});

// --- Booking form submission ---
// Checks the name and email on submit, shows errors beside invalid fields,
// or displays the demo confirmation when both fields are valid.
bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    bookingFullName.value = bookingFullName.value.trim();
    bookingEmail.value = bookingEmail.value.trim();

    const nameError = bookingFullName.value ? "" : "Please enter your full name.";
    const emailError = !bookingEmail.value
        ? "Please enter your email address."
        : bookingEmail.validity.valid
            ? ""
            : "Please enter a valid email address.";

    setBookingFieldError(bookingFullName, bookingFullNameError, nameError);
    setBookingFieldError(bookingEmail, bookingEmailError, emailError);

    if (nameError || emailError) {
        (nameError ? bookingFullName : bookingEmail).focus();
        return;
    }

    bookingConfirmationClass.textContent = bookingClassName.textContent;
    bookingConfirmationDate.textContent = bookingClassDate.textContent;
    bookingConfirmationTime.textContent = bookingClassTime.textContent;
    bookingForm.reset();
    setBookingFieldError(bookingFullName, bookingFullNameError, "");
    setBookingFieldError(bookingEmail, bookingEmailError, "");
    bookingForm.hidden = true;
    bookingDialogSummary.hidden = true;
    bookingConfirmation.hidden = false;
    bookingDialog.setAttribute(
        "aria-describedby",
        `${bookingConfirmationMessage.id} ${bookingConfirmationNotice.id}`
    );
    bookingBackToSchedule.focus();
});

// --- Clearing booking errors as the visitor types ---
bookingFullName.addEventListener("input", () => {
    if (bookingFullName.value.trim()) {
        setBookingFieldError(bookingFullName, bookingFullNameError, "");
    }
});

bookingEmail.addEventListener("input", () => {
    if (bookingEmail.value.trim() && bookingEmail.validity.valid) {
        setBookingFieldError(bookingEmail, bookingEmailError, "");
    }
});

// --- Class card mouse and keyboard controls ---
bookingBackToSchedule.addEventListener("click", closeBookingDialog);

classGrid.addEventListener("click", handleClassCardClick);

classGrid.addEventListener("keydown", (event) => {
    if (event.key !== " ") {
        return;
    }

    const card = event.target.closest(".class-card[data-class-filter]");
    if (!card) {
        return;
    }

    event.preventDefault();
    card.click();
});

// --- Contact feedback events ---
contactButtons.forEach((button) => {
    button.addEventListener("click", () => {
        contactFeedback.hidden = false;
    });
});

dismissContactFeedback.addEventListener("click", () => {
    contactFeedback.hidden = true;
});

// --- Mobile menu events ---
siteNavigationToggle.addEventListener("click", () => {
    const isOpen = siteNavigationToggle.getAttribute("aria-expanded") === "true";
    setSiteNavigationOpen(!isOpen);
});

siteNavigationMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) {
        return;
    }

    setSiteNavigationOpen(false);

    if (window.matchMedia("(max-width: 1200px)").matches && link.hash) {
        const destination = document.getElementById(link.hash.slice(1));
        const heading = destination === document.body
            ? document.querySelector("main h1")
            : destination && destination.querySelector("h1, h2, h3");

        if (heading) {
            heading.tabIndex = -1;
            requestAnimationFrame(() => heading.focus({ preventScroll: true }));
        }
    }
});

// --- Escape key handling ---
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && bookingDialog.open) {
        event.preventDefault();
        closeBookingDialog();
        return;
    }

    if (
        event.key === "Escape"
        && siteNavigationToggle.getAttribute("aria-expanded") === "true"
        && window.matchMedia("(max-width: 1200px)").matches
    ) {
        setSiteNavigationOpen(false);
        siteNavigationToggle.focus();
    }
});
