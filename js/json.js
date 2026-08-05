// ============================================================
// DATA ARRAYS
// Exported at the bottom for use across the app
// ============================================================


// Product cards — name, price, and image path
const products = [
    { name: "Nordic Chair", price: "$50.00", image: "img/product-1.png" },
    { name: "Kruzo Aero Chair", price: "$78.00", image: "img/product-2.png" },
    { name: "Ergonomic Chair", price: "$43.00", image: "img/product-3.png" },
    { name: "Nordic Chair", price: "$50.00", image: "img/product-1.png" },
    { name: "Kruzo Aero Chair", price: "$78.00", image: "img/product-2.png" },
    { name: "Ergonomic Chair", price: "$43.00", image: "img/product-3.png" },
    { name: "Nordic Chair", price: "$50.00", image: "img/product-1.png" },
    { name: "Kruzo Aero Chair", price: "$78.00", image: "img/product-2.png" },
    { name: "Ergonomic Chair", price: "$43.00", image: "img/product-3.png" },
];

// Services section — icon, label, and CSS class per service card
const services = [
    { classname: "shipping", svg: "img/truck.svg", text: "Free Shipping" },
    { classname: "return", svg: "img/return.svg", text: "Hassle Free Returns" },
    { classname: "support", svg: "img/support.svg", text: "24/7 Support" },
    { classname: "shopping", svg: "img/bag.svg", text: "Easy to Shope" },
    { classname: "shipping", svg: "img/truck.svg", text: "Free Shipping" },
    { classname: "return", svg: "img/return.svg", text: "Hassle Free Returns" },
    { classname: "support", svg: "img/support.svg", text: "24/7 Support" },
    { classname: "shopping", svg: "img/bag.svg", text: "Easy to Shope" }
];

// Testimonial cards — customer photo and name
const testimonial = [
    { image: "img/person-1(fe).png", title: "Maria Jones" },
    { image: "img/person-1.avif", title: "Willium Syan" },
    { image: "img/person-1.png", title: "Ryan Smith" }
];

// Team section — member photo and name
const teamdata = [
    { team_img: "img/person_1.jpg", team_title: "Lawson Arnold" },
    { team_img: "img/person_2.jpg", team_title: "Jeremy Walker" },
    { team_img: "img/person_3.jpg", team_title: "Patrik White" },
    { team_img: "img/person_4.jpg", team_title: "Kathryn Ryan" }
]

// Blog posts — thumbnail, post title, and author name
const blogs = [
    {blog_img: "img/post-1.jpg", blog_info: "First Time Home Owner Ideas", blog_title: "Kristin Watson"},
    {blog_img: "img/post-2.jpg", blog_info: "How To Keep Your Furniture Clean", blog_title: "Robert Fox"},
    {blog_img: "img/post-3.jpg", blog_info: "Small Space Furniture Apartment Ideas", blog_title: "Kristin Watson"}, 
    {blog_img: "img/post-1.jpg", blog_info: "First Time Home Owner Ideas", blog_title: "Kristin Watson"},
    {blog_img: "img/post-2.jpg", blog_info: "How To Keep Your Furniture Clean", blog_title: "Robert Fox"},
    {blog_img: "img/post-3.jpg", blog_info: "Small Space Furniture Apartment Ideas", blog_title: "Kristin Watson"}, 
    {blog_img: "img/post-1.jpg", blog_info: "First Time Home Owner Ideas", blog_title: "Kristin Watson"},
    {blog_img: "img/post-2.jpg", blog_info: "How To Keep Your Furniture Clean", blog_title: "Robert Fox"},
    {blog_img: "img/post-3.jpg", blog_info: "Small Space Furniture Apartment Ideas", blog_title: "Kristin Watson"}
]

export { products, services, testimonial, teamdata , blogs};