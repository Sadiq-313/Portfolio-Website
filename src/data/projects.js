/**
 * Projects Data — real projects from GitHub (github.com/Sadiq-313).
 * Order matters: featured projects first.
 */

import multivendorImg from "../assets/images/projects/multivendor.svg";
import saylaniImg from "../assets/images/projects/saylani.svg";
import multisigImg from "../assets/images/projects/multisig.svg";
import signatureImg from "../assets/images/projects/signature.svg";
import solidityImg from "../assets/images/projects/solidity.svg";
import fullstackImg from "../assets/images/projects/fullstack.svg";
import dashboardImg from "../assets/images/projects/dashboard.svg";
import bankingImg from "../assets/images/projects/banking.svg";
import groceryImg from "../assets/images/projects/grocery.svg";
import forkifyImg from "../assets/images/projects/forkify.svg";
import cardsImg from "../assets/images/projects/cards.svg";
import guessImg from "../assets/images/projects/guess.svg";
import tictactoeImg from "../assets/images/projects/tictactoe.svg";
import portfolioImg from "../assets/images/projects/portfolio.svg";

export const projects = [
  {
    id: 1,
    title: "Sadiq MultiVendor Store",
    subtitle: "Full-Stack MERN E-Commerce Platform",
    description: "A full-stack multi-vendor e-commerce platform built with the MERN stack, with a separate backend service.",
    detailedDescription: "Multi-vendor marketplace where sellers manage their own stores and products while customers browse, add to cart and order. Built end to end with React, Node.js, Express and MongoDB, with the backend kept in its own repository.",
    technologies: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    category: "Full Stack",
    featured: true,
    githubUrl: "https://github.com/Sadiq-313/Sadiq-MultiVendor-Store",
    liveUrl: "https://sadiq-multi-vendor-store.vercel.app/",
    image: multivendorImg,
    highlights: [
      "Multi-vendor stores with seller product management",
      "Product catalog, cart and order flow",
      "Separate backend repository (Sadiq-MultiVendor-Store-Backened)",
      "Live deployment on Vercel"
    ]
  },
  {
    id: 2,
    title: "Saylani Job Bank",
    subtitle: "Multi-Branch Employment Matchmaking Platform",
    description: "A multi-branch job bank and employment matchmaking platform for Saylani Welfare, live in production.",
    detailedDescription: "Job bank platform with branch-wise job postings and candidate matching. When a job opens, an eligibility gate and a PostGIS candidate pool (preferred radius 8 km, hard max 10 km) score candidates 0-100 across nine factors. Built with Next.js, React, TypeScript, PostgreSQL with PostGIS, and Drizzle ORM in a pnpm/Turborepo monorepo.",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "PostGIS", "Drizzle"],
    category: "Full Stack",
    featured: true,
    githubUrl: "https://github.com/Sadiq-313/saylani-job-bank",
    liveUrl: "https://saylanijobbank.com",
    image: saylaniImg,
    highlights: [
      "Live production platform at saylanijobbank.com",
      "AI auto-matching: eligibility gate + PostGIS radius search",
      "Candidate scoring 0-100 across nine factors",
      "Next.js 15 + React 19 + TypeScript monorepo"
    ]
  },
  {
    id: 3,
    title: "MultiSig Wallet (2-of-3)",
    subtitle: "EIP-712 Multi-Signature Wallet DApp",
    description: "A 2-of-3 multi-signature wallet: propose a transaction, collect two owner signatures, then execute on-chain.",
    detailedDescription: "Solidity smart contract with EIP-712 typed-data signing, replay and duplicate-signature protection, and a React + Ethers.js frontend with five pages. Deployed on Ethereum Sepolia testnet with 17 passing Foundry tests.",
    technologies: ["Solidity", "Foundry", "React", "Ethers.js", "EIP-712"],
    category: "Web3",
    featured: true,
    githubUrl: "https://github.com/Sadiq-313/MultiSign-Wallet",
    liveUrl: "https://sepolia.etherscan.io/address/0xa66B4b9aacB62c347b85e6C1dD1c4dE7637e0E0F",
    image: multisigImg,
    highlights: [
      "2-of-3 owner approval with EIP-712 signatures",
      "17/17 Foundry tests passing",
      "Deployed and verified on Sepolia testnet",
      "React frontend: dashboard, create, transactions, owners"
    ]
  },
  {
    id: 4,
    title: "Web3 Dual Signature Verification Studio",
    subtitle: "EIP-191 & EIP-712 Signing Lab",
    description: "An interactive studio to sign and verify Ethereum messages with MetaMask, covering both EIP-191 and EIP-712.",
    detailedDescription: "Connect a wallet, sign plain messages (EIP-191) or typed structured data (EIP-712), and verify signatures by recovering the signer address. Includes a guided test lab for both standards.",
    technologies: ["TypeScript", "React", "Ethers.js", "MetaMask", "EIP-191", "EIP-712"],
    category: "Web3",
    featured: true,
    githubUrl: "https://github.com/Sadiq-313/web3-dual-signature-verification-studio",
    image: signatureImg,
    highlights: [
      "EIP-191 personal_sign and EIP-712 typed data side by side",
      "Signature recovery and verification in the browser",
      "Guided test cases for both standards"
    ]
  },
  {
    id: 5,
    title: "Solidity Projects Collection",
    subtitle: "Smart Contract Projects & Assignments",
    description: "A collection of Solidity smart contract projects: ERC-20, ERC-721, FundMe, UUPS proxies, escrow and more.",
    detailedDescription: "Hands-on smart contract work covering token standards (ERC-20/ERC-721), crowdfunding with Chainlink price feeds, low-level calls, delegatecall, UUPS upgradeable proxies, EIP-3009 transfer with authorization, stablecoins, bridges and escrow — each with Foundry tests.",
    technologies: ["Solidity", "Foundry", "OpenZeppelin", "Chainlink"],
    category: "Web3",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/SOLIDITY-PROJECT",
    image: solidityImg,
    highlights: [
      "ERC-20 and ERC-721 tokens with OpenZeppelin",
      "UUPS upgradeable proxies and escrow",
      "Stablecoin engine with liquidation logic",
      "Foundry unit tests for every project"
    ]
  },
  {
    id: 6,
    title: "Full-Stack Project",
    subtitle: "First End-to-End MERN Application",
    description: "My first full-stack project, connecting a React frontend to a Node.js and MongoDB backend.",
    detailedDescription: "The project where frontend, REST APIs and database first came together: Express routes, MongoDB models and a React UI consuming them.",
    technologies: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    category: "Full Stack",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Full-stack-Project",
    image: fullstackImg,
    highlights: [
      "REST API with Express and MongoDB",
      "React frontend consuming live API data"
    ]
  },
  {
    id: 7,
    title: "User Dashboard",
    subtitle: "User Management with Separate Backend",
    description: "A user management dashboard with its own backend service for CRUD operations.",
    detailedDescription: "Dashboard UI for listing and managing users, backed by a dedicated Node.js API repository (UserDashboard-Backend).",
    technologies: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    category: "Full Stack",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/user-dashboard",
    image: dashboardImg,
    highlights: [
      "User CRUD with search and listing",
      "Separate backend repository"
    ]
  },
  {
    id: 8,
    title: "Banking System",
    subtitle: "JavaScript Banking Application",
    description: "A banking application built with JavaScript for account operations and transactions.",
    detailedDescription: "Practice project modelling bank accounts, deposits, withdrawals and transaction history in JavaScript.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "Frontend",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Banking-system",
    image: bankingImg,
    highlights: [
      "Account balance and transaction handling",
      "DOM-driven interface updates"
    ]
  },
  {
    id: 9,
    title: "Grocery Application",
    subtitle: "Products, Cart & Orders",
    description: "A simple and fast grocery app for managing products, cart, and orders with a clean interface.",
    detailedDescription: "Grocery storefront practice project: product listing, cart management and order handling.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "Frontend",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Grocery-Application",
    image: groceryImg,
    highlights: [
      "Product catalog with cart state",
      "Order management flow"
    ]
  },
  {
    id: 10,
    title: "Forkify",
    subtitle: "Food Menu Website",
    description: "A simple, clean, and responsive food menu website built to practice frontend fundamentals.",
    detailedDescription: "Responsive food menu site focused on layout, styling and interactive menu browsing.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "Frontend",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Forkify",
    image: forkifyImg,
    highlights: [
      "Responsive menu layout",
      "Clean CSS design practice"
    ]
  },
  {
    id: 11,
    title: "Dynamic Cards Project",
    subtitle: "React Profile Cards",
    description: "A responsive React application that displays user profile cards dynamically.",
    detailedDescription: "React components rendering profile cards from data, practising props, lists and responsive layout.",
    technologies: ["React", "JavaScript", "CSS"],
    category: "Frontend",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Dynamic-Cards-Project",
    image: cardsImg,
    highlights: [
      "Data-driven React components",
      "Responsive card grid"
    ]
  },
  {
    id: 12,
    title: "Guess My Number",
    subtitle: "JavaScript Logic Game",
    description: "A simple number guessing game to practice programming logic.",
    detailedDescription: "Browser game with score tracking and feedback states, built with vanilla JavaScript DOM manipulation.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "Frontend",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Guess-My-Number",
    image: guessImg,
    highlights: [
      "Game state, score and high-score logic",
      "Instant feedback UI"
    ]
  },
  {
    id: 13,
    title: "Tic Tac Toe Game",
    subtitle: "Two-Player Browser Game",
    description: "A classic Tic Tac Toe game built with JavaScript.",
    detailedDescription: "Two-player Tic Tac Toe with win detection and restart, practising game logic and DOM events.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "Frontend",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Tic-Tac-Toe-Game",
    image: tictactoeImg,
    highlights: [
      "Win/draw detection logic",
      "Turn-based gameplay"
    ]
  },
  {
    id: 14,
    title: "Developer Portfolio Website",
    subtitle: "React & Framer Motion Showcase",
    description: "This portfolio website, showcasing skills, projects, and contact information.",
    detailedDescription: "Responsive portfolio built with React, Tailwind CSS and Framer Motion, with project filtering and detail modals. The project list is kept in sync with my real GitHub repositories.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Framer Motion"],
    category: "Frontend",
    featured: false,
    githubUrl: "https://github.com/Sadiq-313/Portfolio-Website",
    image: portfolioImg,
    highlights: [
      "Project filtering with instant reactivity",
      "Detail modal for every project",
      "Responsive dark design with Framer Motion"
    ]
  }
];

// Available filter tags for the project section
export const filterOptions = [
  "All Projects",
  "Full Stack",
  "Web3",
  "React",
  "JavaScript",
  "Solidity",
  "Node.js",
  "MongoDB"
];
