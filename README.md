# Ex09 Event Registration Web Application
# Date:03-12-2026
# AIM:
To design, develop and deploy a web application for event registration.

# DESIGN STEPS:
## Step 1:
Create a new frame.

## Step 2:
Select any one preset size of your choice.

## Step 3:
Select the shapes you need.

## Step 4:
Import images as needed.

## Step 5:
Create pages based on your need and link them.

## Step 6:
Validate the HTML and CSS code.

## Step 6:
Publish the website in the given URL.

# DESIGN TOOL:
Figma

# CODE:
```

    <!-- Navigation Bar -->
    <nav class="navbar">
        <h2>EventHub</h2>

        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#register" class="nav-btn">Register Now</a>
    </nav>


    <!-- Home Section -->
    <section class="hero" id="home">

        <div class="hero-content">
            <h1>Join Our Exciting Events!</h1>

            <p>
                Learn, Connect and Grow with Amazing Events
            </p>

            <a href="#events" class="explore-btn">
                Explore Events
            </a>
        </div>

        <div class="hero-image">
            <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600"
                 alt="Event Conference">
        </div>

    </section>


    <!-- Upcoming Events -->
    <section class="events" id="events">

        <h2>Upcoming Events</h2>

        <div class="event-container">

            <div class="event-card">
                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500"
                     alt="Technical Workshop">

                <h3>Technical Workshop</h3>

                <p>Date: December 15, 2026</p>
                <p>Location: Chennai</p>

                <a href="#register">Register Now</a>
            </div>


            <div class="event-card">
                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500"
                     alt="Web Development">

                <h3>Web Development</h3>

                <p>Date: December 15, 2026</p>
                <p>Location: Online</p>

                <a href="#register">Register Now</a>
            </div>


            <div class="event-card">
                <img src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500"
                     alt="Cultural Event">

                <h3>Cultural Event</h3>

                <p>Date: December 20, 2026</p>
                <p>Location: Chennai</p>

                <a href="#register">Register Now</a>
            </div>

        </div>

    </section>


    <!-- Registration Form -->
    <section class="registration" id="register">

        <h2>Register Now</h2>

        <form id="registrationForm">

            <input type="text" id="name"
                   placeholder="Enter Your Name" required>

            <input type="email" id="email"
                   placeholder="Enter Your Email" required>

            <input type="tel" id="phone"
                   placeholder="Enter Phone Number"
                   pattern="[0-9]{10}" required>

            <select id="event" required>
                <option value="">Select Event</option>
                <option>Technical Workshop</option>
                <option>Web Development</option>
                <option>Cultural Event</option>
            </select>

            <button type="submit">Register</button>

            <p id="message"></p>

```
# OUTPUT:
<img width="1810" height="887" alt="exp91" src="https://github.com/user-attachments/assets/27d55ca8-3d38-4049-b064-583306cc0393" />
<img width="1823" height="861" alt="exp9 2" src="https://github.com/user-attachments/assets/f8bae56b-00b3-4030-bf0b-b0f468027348" />
<img width="1808" height="786" alt="exp9 3" src="https://github.com/user-attachments/assets/2c1d88c2-148f-4e24-b388-e4fc298e8094" />

# RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
