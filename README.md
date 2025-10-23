# 🐾 WarmPaws - Winter Pet Care Services

<div align="center">
  
  ![WarmPaws Banner](https://img.shields.io/badge/WarmPaws-Winter_Pet_Care-orange?style=for-the-badge&logo=pawprint)
  
  **Keep your furry friends warm, healthy, and happy all winter long!**
  
  [![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
  [![Firebase](https://img.shields.io/badge/Firebase-12.4.0-FFCA28?style=flat&logo=firebase&logoColor=white)](https://firebase.google.com/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.16-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
  
  [Live Demo](https://warm-paws-932c4.web.app/) • [Features](#-features) • [Getting Started](#-getting-started) • [Tech Stack](#️-tech-stack)

</div>

---

## 📖 About WarmPaws

**WarmPaws** is a comprehensive winter pet care service platform designed to help pet owners navigate the challenges of cold weather. From professional grooming and coat fitting to nutritional consultations and wellness check-ups, WarmPaws connects you with expert veterinarians and specialized pet care services to ensure your pets stay comfortable and healthy during winter months.

### 🎯 Purpose

Winter can be tough on our pets. WarmPaws aims to:

- Provide easy access to specialized winter pet care services
- Educate pet owners about cold weather safety
- Connect pet parents with expert veterinarians
- Offer comprehensive solutions for winter pet wellness

---

## ✨ Features

### 🔐 **User Authentication**

- Secure Firebase authentication with email/password
- Social login integration (Google, GitHub)
- Password reset functionality
- Protected routes for authenticated users
- Persistent user sessions

### 🏥 **Service Management**

- Browse 6 specialized winter pet care services
- Detailed service pages with provider information
- Service ratings and slot availability
- Real-time service booking (coming soon)
- Filter services by category

### 🎨 **Interactive UI/UX**

- Responsive design for all devices
- Smooth animations with AOS (Animate On Scroll)
- Dynamic hero slider with Swiper.js
- Toast notifications for user feedback
- Modern, accessible component design

### 👨‍⚕️ **Expert Veterinarians**

- Meet our team of 4 specialized vets
- View credentials and experience
- Specialty areas including dermatology, nutrition, and emergency care

### 💬 **Testimonials**

- Real customer reviews and ratings
- 5-star rating system
- Build trust through social proof

### 🌨️ **Winter Care Tips**

- 6 essential winter care guidelines
- Expert-backed advice for pet safety
- Easy-to-follow recommendations

### 👤 **User Profile**

- Personalized profile management
- Update user information
- View booking history (coming soon)

---

## 🛠️ Tech Stack

### **Frontend**

- **React 19.1.1** - Modern UI library with latest features
- **React Router 7.9.4** - Client-side routing and navigation
- **Tailwind CSS 4.1.16** - Utility-first CSS framework
- **DaisyUI 5.3.8** - Tailwind CSS component library
- **Vite 7.1.7** - Lightning-fast build tool and dev server

### **Libraries & Tools**

- **Firebase 12.4.0** - Authentication and backend services
- **Swiper 12.0.3** - Modern touch slider
- **AOS 2.3.4** - Scroll animations
- **React Hot Toast 2.6.0** - Beautiful notifications
- **React Icons 5.5.0** - Popular icon library

### **Development Tools**

- **ESLint** - Code linting and quality
- **Vite Plugin React** - Fast refresh and HMR
- **PostCSS** - CSS transformations

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/programming-hero-web-course2/b12-a9-firesheild-SarwarMorshad.git
   cd WarmPaws
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   VITE_apiKey=your_firebase_api_key
   VITE_authDomain=your_firebase_auth_domain
   VITE_projectId=your_firebase_project_id
   VITE_storageBucket=your_firebase_storage_bucket
   VITE_messagingSenderId=your_firebase_messaging_sender_id
   VITE_appId=your_firebase_app_id
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173`

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

### Linting

```bash
# Run ESLint to check code quality
npm run lint
```

---

## 📁 Project Structure

```
WarmPaws/
├── public/
│   └── data.json              # Service data, tips, vets, testimonials
├── src/
│   ├── assets/                # Images and static files
│   ├── components/            # Reusable UI components
│   │   ├── ExpertVets.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSlider.jsx
│   │   ├── NavBar.jsx
│   │   ├── ServiceCards.jsx
│   │   ├── Testimonials.jsx
│   │   └── WinterCareTips.jsx
│   ├── context/               # React Context
│   │   └── AuthContext.jsx
│   ├── firebase/              # Firebase configuration
│   │   └── firebase.init.js
│   ├── layouts/               # Layout components
│   │   └── MainLayout.jsx
│   ├── pages/                 # Page components
│   │   ├── ForgotPassword.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MyProfile.jsx
│   │   ├── Register.jsx
│   │   ├── ServiceDetails.jsx
│   │   └── Services.jsx
│   ├── provider/              # Context providers
│   │   └── AuthProvider.jsx
│   ├── Routes/                # Routing configuration
│   │   ├── PrivateRoute.jsx
│   │   └── Router.jsx
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── .env                       # Environment variables (create this)
├── eslint.config.js           # ESLint configuration
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind configuration
└── vite.config.js             # Vite configuration
```

---

## 🔑 Key Features Explained

### Authentication Flow

```
User Registration → Email Verification → Login → Access Protected Routes
                                          ↓
                            Firebase Auth Management
                                          ↓
                        Session Persistence & Security
```

### Service Categories

1. **Clothing** - Winter coat fitting
2. **Grooming** - Paw treatment and winter grooming
3. **Exercise** - Indoor playtime sessions
4. **Health** - Nutritional consultations
5. **Housing** - Heated shelter installation
6. **Veterinary** - Winter wellness check-ups

---

## 🎨 Design Highlights

- **Responsive Design**: Seamless experience on mobile, tablet, and desktop
- **Modern UI**: Clean, intuitive interface with smooth transitions
- **Accessibility**: WCAG compliant components
- **Performance**: Optimized loading and rendering
- **Animation**: Subtle, purposeful animations using AOS

---

## 🔐 Security Features

- Environment variable protection for sensitive data
- Firebase security rules implementation
- Private route protection
- Secure password reset flow
- Input validation and sanitization

---

## 🚧 Upcoming Features

- [ ] Real-time booking system
- [ ] Payment integration
- [ ] Pet profile management
- [ ] Appointment calendar
- [ ] Email notifications
- [ ] Review and rating system for services
- [ ] Admin dashboard
- [ ] Live chat support
- [ ] Mobile app version

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is part of the Programming Hero Web Course assignment.

---

## 👨‍💻 Author

**Sarwar Morshad**

- GitHub: [@SarwarMorshad](https://github.com/SarwarMorshad)

---

## 🙏 Acknowledgments

- [Programming Hero](https://www.programming-hero.com/) - Course provider
- [Firebase](https://firebase.google.com/) - Backend services
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [React Icons](https://react-icons.github.io/react-icons/) - Icon library
- [Swiper](https://swiperjs.com/) - Slider component
- All the amazing open-source contributors!

---

## 📞 Support

For support, email dev.sarwarmorshad@gmail.com or open an issue in the repository.

---

<div align="center">
  
  **⭐ Star this repository if you found it helpful!**
  
  Made with ❤️ and ☕ for pets everywhere
  
  ![Paw Print](https://img.shields.io/badge/🐾-WarmPaws-orange?style=flat)

</div>
