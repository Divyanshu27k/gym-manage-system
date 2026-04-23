# 🏋️ Fitness SaaS Platform (Multi-Tenant Gym Management System)

A **full-stack SaaS application** for managing gyms, members, payments, analytics, and multi-tenant operations with a **Founder Panel + Admin Dashboard + User Portal**.

---

## 🌟 Key Features

### 👨‍💼 Founder Panel (Super Admin)

* Manage multiple gyms
* Subscription plans (Starter, Professional, Enterprise)
* Revenue analytics dashboard
* Global alerts system
* SaaS-level system configuration

### 🏢 Gym Management Portal

* Member management
* Workout plan creation
* Payment tracking
* Gym shop (products)
* Analytics dashboard
* User role management (Admin, Manager, Trainer)

### 📱 User Portal

* Membership tracking
* Workout plans
* Payments history
* Profile management

---

## 🖥️ UI Preview

### 🔹 Gym Dashboard

![Dashboard](./screenshots/dashboard.png)

### 🔹 Member Management

![Members](./screenshots/members.png)

### 🔹 Payments

![Payments](./screenshots/payments.png)

### 🔹 Shop

![Shop](./screenshots/shop.png)

### 🔹 Analytics

![Analytics](./screenshots/analytics.png)

### 🔹 Founder Panel

![Founder](./screenshots/founder.png)

---

## 🏗️ Tech Stack

### 🔹 Frontend

* React.js (Vite)
* Tailwind CSS
* Axios

### 🔹 Backend

* Spring Boot (Java)
* REST APIs
* Spring Security

### 🔹 Database

* MySQL

### 🔹 DevOps

* Docker & Docker Compose
* Jenkins (CI/CD)
* AWS (Deployment - Planned)
* Kubernetes (Scaling - Planned)

---

## 📂 Project Structure

```bash
fitness-app/
│
├── client-portal/        # User App (React)
├── founder-portal/       # SaaS Admin Panel (React)
├── management-portal/    # Gym Admin Panel (React)
├── server/               # Spring Boot Backend
├── docker-compose.yml
└── schema.sql
```

---

## ⚙️ Installation & Setup

### 🔹 1. Clone Repo

```bash
git clone https://github.com/your-username/fitness-app.git
cd fitness-app
```

---

### 🔹 2. Run using Docker

```bash
docker compose up --build
```

---

### 🔹 3. Access Applications

| Service       | URL                   |
| ------------- | --------------------- |
| Founder Panel | http://localhost:5172 |
| Gym Panel     | http://localhost:5173 |
| User App      | http://localhost:5174 |
| Backend API   | http://localhost:8080 |

---

## 🛢️ Database Configuration

```properties
spring.datasource.url=jdbc:mysql://mysql-db:3306/fitness_db
spring.datasource.username=root
spring.datasource.password=your_password
```

---

## 🔄 CI/CD Pipeline (Jenkins)

* Auto build on Git push
* Docker image creation
* Container deployment

```bash
Pipeline:
GitHub → Jenkins → Docker Build → Deploy
```

---

## ☁️ Future Enhancements

* AWS Deployment (EC2 + RDS)
* Kubernetes auto-scaling
* Payment Gateway Integration (Razorpay/Stripe)
* AI-based fitness recommendations

---

## 🧠 Learning Outcomes

* Full SaaS architecture design
* Multi-tenant system handling
* Docker-based deployment
* CI/CD pipeline setup
* Microservices-ready structure

---

## 📸 Screenshots Folder Setup

Create a folder:

```bash
screenshots/
```

Then add images:

* dashboard.png
* members.png
* payments.png
* shop.png
* analytics.png
* founder.png

---

## 👨‍💻 Author

**Divyanshu Kumar**
Software Engineer | Java Developer

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
