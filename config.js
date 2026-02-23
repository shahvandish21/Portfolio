/* ============================================
   Portfolio Configuration - Vandish Shah
   Edit this file to customize your portfolio
   ============================================ */

// Personal Information
const config = {
    // Your Name
    name: "Vandish Shah",
    
    // Profile Photo (relative to index.html)
    profileImage: "Vandish.jpeg",
    
    // Tagline (supports typing animation)
    tagline: "Building Tomorrow's Solutions with Today's Technology",
    
    // Short bio
    bio: "Passionate developer and data enthusiast",
    
    // Education
    education: [
        {
            degree: "BTECH",
            institution: "JG University Ahmedabad",
            status: "Currently Pursuing",
            description: "Bachelor of Technology"
        },
        {
            degree: "Diploma in Computer Engineering",
            institution: "C U Shah Polytechnic Surendranagar",
            status: "Completed",
            description: "Computer Engineering Diploma"
        }
    ],
    
    // Skills - Categories and individual skills
    skills: {
        frontend: {
            title: "Frontend",
            icon: "fa-code",
            items: [
                { name: "HTML", level: 90 },
                { name: "CSS", level: 85 },
                { name: "JavaScript", level: 80 }
            ]
        },
        programming: {
            title: "Programming",
            icon: "fa-terminal",
            items: [
                { name: "Python", level: 85 }
            ]
        },
        data: {
            title: "Data",
            icon: "fa-chart-bar",
            items: [
                { name: "Data Analysis", level: 75 },
                { name: "Data Visualization", level: 70 }
            ]
        }
    },
    
    // Skills Icons (displayed at bottom of skills section)
    skillsIcons: [
        { icon: "fab fa-html5", name: "HTML", color: "#e34c26" },
        { icon: "fab fa-css3-alt", name: "CSS", color: "#264de4" },
        { icon: "fab fa-js", name: "JS", color: "#f7df1e" },
        { icon: "fab fa-python", name: "Python", color: "#3776ab" },
        { icon: "fas fa-database", name: "SQL", color: "#4479a1" },
        { icon: "fas fa-chart-pie", name: "Analytics", color: "#ff6b6b" }
    ],
    
    // Hobbies
    hobbies: [
        {
            name: "Watching Movies",
            description: "Love exploring different genres and cinematic masterpieces from around the world",
            icon: "fa-film"
        },
        {
            name: "Listening Music",
            description: "Music is the universal language that connects souls across boundaries",
            icon: "fa-music"
        },
        {
            name: "Travelling",
            description: "Discovering new places, cultures, and creating unforgettable memories",
            icon: "fa-plane"
        }
    ],
    
    // Social Links
    social: {
        linkedin: "#",
        github: "#",
        twitter: "#",
        instagram: "#"
    },
    
    // Contact Email
    email: "vandish@example.com",
    
    // Admin Email (where access requests will be sent)
    adminEmail: "vandish@example.com",
    
    // Portfolio created date
    createdYear: "2024"
};

// Make config available globally
window.portfolioConfig = config;
