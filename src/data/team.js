// ============================================================================
// HOW TO ADD PHOTOS AND UPDATE NAMES:
// 1. Save member photo files (JPG/PNG/WebP) inside: src/assets/members/
// 2. Import the photo at the top of this file:
//    import aaravPhoto from '../assets/members/aarav.jpg';
// 3. Set the `photo` property to your imported photo (e.g. photo: aaravPhoto).
//    If `photo: null`, it automatically falls back to the default landscape illustration.
// ============================================================================

// Example photo imports (uncomment when you add your photo files):
// import aaravPhoto from '../assets/members/aarav.jpg';
// import ananyaPhoto from '../assets/members/ananya.png';

export const YEARS = ["2026-27", "2025-26", "2024-25"];

export const teamByYear = {
  "2026-27": {
    chairperson: { 
      name: "Aarav Sharma", 
      photo: null // Replace `null` with your imported image variable e.g. `aaravPhoto`
    },
    viceChairpersons: [
      { name: "Ananya Patel", photo: null },
      { name: "Rohan Verma", photo: null }
    ],
    secretary: { name: "Diya Mehta", photo: null },
    jointSecretary: { name: "Kabir Singh", photo: null },
    treasurer: { name: "Ishaan Joshi", photo: null },
    jointTreasurer: { name: "Sanya Gupta", photo: null },
    studentLeaders: [
      { name: "Devansh Roy", photo: null },
      { name: "Tanvi Shah", photo: null }
    ],
    eventHeads: [
      { name: "Yash Nambiar", photo: null },
      { name: "Riya Kapoor", photo: null },
      { name: "Arjun Trivedi", photo: null }
    ],
    publicityHeads: [
      { name: "Kunal Shah", photo: null },
      { name: "Avani Deshmukh", photo: null },
      { name: "Siddharth Jain", photo: null }
    ],
    creativesHead: [
      { name: "Zara Khan", photo: null },
      { name: "Aditya Hegde", photo: null }
    ],
    technicalHeads: [
      { name: "Siddharth Rao", photo: null },
      { name: "Meera Nair", photo: null }
    ]
  },
  "2025-26": {
    chairperson: { name: "Vikram Malhotra", photo: null },
    viceChairpersons: [
      { name: "Neha Deshmukh", photo: null },
      { name: "Kunal Ahuja", photo: null }
    ],
    secretary: { name: "Pooja Hegde", photo: null },
    jointSecretary: { name: "Varun Kulkarni", photo: null },
    treasurer: { name: "Siddharth Jain", photo: null },
    jointTreasurer: { name: "Shruti Aggarwal", photo: null },
    studentLeaders: [
      { name: "Aman Varma", photo: null },
      { name: "Kavya Iyer", photo: null }
    ],
    eventHeads: [
      { name: "Pranav Bhat", photo: null },
      { name: "Sneha Reddy", photo: null },
      { name: "Karthik Pillai", photo: null }
    ],
    publicityHeads: [
      { name: "Tushar Gupta", photo: null },
      { name: "Isha Ambani", photo: null },
      { name: "Rohan Mehra", photo: null }
    ],
    creativesHead: [
      { name: "Simran Kaur", photo: null },
      { name: "Hardik Saxena", photo: null }
    ],
    technicalHeads: [
      { name: "Rahul Menon", photo: null },
      { name: "Ishita Banerjee", photo: null }
    ]
  },
  "2024-25": {
    chairperson: { name: "Rishabh Sen", photo: null },
    viceChairpersons: [
      { name: "Aditi Rao", photo: null },
      { name: "Nikhil Pandey", photo: null }
    ],
    secretary: { name: "Natasha Roy", photo: null },
    jointSecretary: { name: "Dhruv Merchant", photo: null },
    treasurer: { name: "Bhavya Chopra", photo: null },
    jointTreasurer: { name: "Parth Somani", photo: null },
    studentLeaders: [
      { name: "Gaurav Dave", photo: null },
      { name: "Tanya Rastogi", photo: null }
    ],
    eventHeads: [
      { name: "Sameer Sheikh", photo: null },
      { name: "Anushka Shetty", photo: null },
      { name: "Farhan Ali", photo: null }
    ],
    publicityHeads: [
      { name: "Naman Ojha", photo: null },
      { name: "Pooja Sawant", photo: null },
      { name: "Karan Johar", photo: null }
    ],
    creativesHead: [
      { name: "Kriti Sanon", photo: null },
      { name: "Manish Malhotra", photo: null }
    ],
    technicalHeads: [
      { name: "Tarun Bajaj", photo: null },
      { name: "Deepa Nair", photo: null }
    ]
  }
};
