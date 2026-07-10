# Weekly Report Management System

A full-stack web application developed to simplify employee weekly reporting, project monitoring, manager approval workflows, team performance analysis, and AI-powered team insights.

The system allows team members to submit weekly progress reports while enabling managers to review reports, monitor team productivity, analyze workload distribution, and receive AI-generated summaries.

---

# Project Features

## Team Member Features

- User registration and login
- JWT based authenticationa
- View assigned projects
- Create weekly reports
- Update draft reports
- Submit completed reports
- View personal report history
- Receive notifications
- Track report submission status


## Manager Features

- Manager dashboard
- View team report statistics
- Review employee reports
- Approve or reject reports
- Monitor project workload
- View team activity feed
- Analyze reporting performance
- View visual analytics charts


## AI Chat Assistant (Bonus Feature)

The system includes an AI-powered assistant to help managers understand team activities and generate insights from weekly reports.

Example questions:

- What did the team complete last week?
- What are the main blockers?
- Which project has the highest workload?
- Generate a summary of team progress.

---

# Technology Stack


## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Recharts


## Backend

- Java 17
- Spring Boot
- Spring Security
- JWT Authentication
- Hibernate / JPA
- REST API


## Database

- MySQL


## AI Integration

- OpenAI GPT-4o-mini


---

# System Architecture

The application follows a layered architecture design.


```
                 Users

                   |

            React Frontend

                   |

              REST API

                   |

          Spring Boot Backend

                   |

       ----------------------------

       Controller Layer

       Service Layer

       Repository Layer

       Database Layer

       ----------------------------

                   |

              MySQL Database

                   |

             AI Chat Service

                   |

           OpenAI GPT-4o-mini

```

## Architecture Benefits

- Separation of concerns
- Maintainable code structure
- Easy debugging and testing
- Scalable backend design


---

# Project Structure


```
weekly-report-management-system

│
├── backend
│   │
│   ├── src
│   ├── pom.xml
│   ├── mvnw
│   └── Spring Boot Application
│
├── frontend
│   │
│   ├── src
│   ├── package.json
│   ├── package-lock.json
│   └── React Application
│
├── database
│   │
│   └── weekly_report_db.sql
│
├── documentation
│   │
│   ├── ER-Diagram.png
│   ├── System-Architecture.png
│   └── Presentation.pptx
│
└── README.md

```

---

# Backend Setup


## Requirements

Install:

- Java JDK 17+
- Maven
- MySQL


---

## Database Setup


Create database:


```sql
CREATE DATABASE weekly_report_db;
```


Import SQL file:


```
database/weekly_report_db.sql
```


---

## Backend Configuration


Navigate to:


```
backend/src/main/resources/application.properties
```


Configure database:


```properties
spring.datasource.url=jdbc:mysql://localhost:3306/weekly_report_db

spring.datasource.username=root

spring.datasource.password=your_password
```


AI configuration:


```properties
openai.api.key=${OPENAI_API_KEY}
```


---

## Run Backend


Open terminal:


```bash
cd backend
```


Install dependencies:


```bash
mvn clean install
```


Start application:


```bash
mvn spring-boot:run
```


Backend runs on:


```
http://localhost:8080
```

---

# Frontend Setup


## Requirements

Install:

- Node.js
- npm


---

## Install Dependencies


Navigate:


```bash
cd frontend
```


Install packages:


```bash
npm install
```


---

## Run Frontend


Start development server:


```bash
npm run dev
```


Frontend runs on:


```
http://localhost:5173
```

---

# API Documentation


## Authentication APIs


Register:

```
POST /api/auth/register
```


Login:

```
POST /api/auth/login
```


---

## Report APIs


Create report:

```
POST /api/reports
```


View personal reports:

```
GET /api/reports/my
```


Update report:

```
PUT /api/reports/{id}
```


Submit report:

```
PATCH /api/reports/{id}/submit
```


---

## Manager APIs


View reports:

```
GET /api/manager/reports
```


Approve report:

```
PATCH /api/manager/reports/{id}/approve
```


Reject report:

```
PATCH /api/manager/reports/{id}/reject
```


---

## Project APIs


Get projects:

```
GET /api/projects
```


Create project:

```
POST /api/projects
```


Assign members:

```
POST /api/projects/members
```


---

## Analytics APIs


Task trend:

```
GET /api/manager/analytics/task-trend
```


Member submission:

```
GET /api/manager/analytics/member-status
```


Project workload:

```
GET /api/manager/analytics/projects
```


Activity feed:

```
GET /api/manager/analytics/activity
```

---

# Database Design


The system database contains the following main entities:


## User

Stores employee information:

- User ID
- Full name
- Email
- Password
- Role
- Status


## Role

Defines user permissions:


```
ADMIN

MANAGER

TEAM_MEMBER
```


## Project

Stores:

- Project name
- Description
- Status
- Project creator


## Weekly Report

Stores employee progress:


- Completed tasks
- Planned tasks
- Blockers
- Working hours
- Report status
- Submission date


## Notification

Stores:

- User notifications
- Approval updates
- System messages


ER Diagram:

```
documentation/ER-Diagram.png
```

---

# Authentication and Security


The application uses JWT based authentication with Spring Security.


Authentication flow:


```
User Login

      |

Validate Credentials

      |

Generate JWT Token

      |

Frontend Stores Token

      |

Token Sent With API Requests

      |

Spring Security Validation

```


Security Features:

- JWT authentication
- Password encryption
- Protected API endpoints
- Role-based authorization


---

# Role Based Access Control


## Team Member

Permissions:

- Create reports
- Update reports
- Submit reports
- View notifications


## Manager

Permissions:

- Review reports
- Approve reports
- Reject reports
- View analytics
- Use AI assistant


## Admin

Permissions:

- Manage users
- Manage roles
- Manage system access


---

# AI Chat Assistant


The AI assistant provides managers with intelligent insights from weekly reports.


Architecture:


```
Manager Question

        |

React AI Chat Component

        |

Spring Boot AI Service

        |

Weekly Report Data

        |

OpenAI GPT-4o-mini

        |

Generated Response

```


Benefits:

- Faster decision making
- Automated team summaries
- Identify blockers
- Understand workload distribution


---

# Challenges and Solutions


## JWT Authentication


Challenge:

Implementing secure authentication.


Solution:

Implemented:

- Spring Security
- JWT authentication filter
- Protected routes


---

## Role Based Access Control


Challenge:

Different users require different permissions.


Solution:

Implemented:

- Role entity
- Security configuration
- Frontend route protection


---

## Dashboard Analytics


Challenge:

Displaying meaningful team insights.


Solution:

Implemented:

- Analytics APIs
- Data aggregation
- Recharts visualization


---

## AI Integration


Challenge:

Generating useful team insights.


Solution:

Implemented:

- AI service layer
- Weekly report context generation
- OpenAI API integration


---

# Future Improvements


Possible future enhancements:

- Mobile application
- Cloud deployment
- Email notifications
- Real-time notifications
- Advanced AI RAG implementation
- Automated weekly reminders
- More detailed productivity analytics


---

# Documentation


Additional project documents:


```
documentation

├── ER-Diagram.png

├── System-Architecture.png

└── Presentation.pptx

```


---

# Author

Roshan
Developed as part of a Software Engineering Internship Assignment.
