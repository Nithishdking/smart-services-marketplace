🛠️ Smart Services Marketplace



A full-stack service marketplace platform that connects customers with service providers through a secure web application.



The platform allows customers to discover services, book appointments, track bookings, submit reviews, and manage their profiles. Service providers can manage their services and bookings, while administrators can manage the platform, monitor activity, view analytics, and generate reports.



\---



🚀 Project Overview



Smart Services Marketplace is built using a modern full-stack architecture with:



\* ASP.NET Core Web API

\* React.js

\* Entity Framework Core

\* SQL Server

\* JWT Authentication

\* Clean Architecture

\* REST APIs

\* Chart.js

\* Excel and PDF reporting



The application provides separate functionality for three major roles:



Customer

&#x20;  │

&#x20;  ├── Browse Services

&#x20;  ├── Book Service

&#x20;  ├── Manage Bookings

&#x20;  ├── Cancel Booking

&#x20;  ├── Submit Reviews

&#x20;  └── Manage Profile

&#x20;      

Provider

&#x20;  │

&#x20;  ├── Manage Services

&#x20;  ├── View Bookings

&#x20;  ├── Approve / Reject Bookings

&#x20;  ├── Complete Bookings

&#x20;  ├── Track Earnings

&#x20;  └── Manage Profile



Admin

&#x20;  │

&#x20;  ├── Manage Users

&#x20;  ├── Manage Providers

&#x20;  ├── Manage Services

&#x20;  ├── Manage Bookings

&#x20;  ├── Manage Reviews

&#x20;  ├── View Dashboard

&#x20;  └── Generate Reports



✨ Features



👤 Customer Features



\* User registration and login

\* JWT-based authentication

\* User profile management

\* Profile image upload

\* Browse available services

\* View service details

\* Book services

\* Select appointment dates

\* Manage bookings

\* Cancel bookings

\* Cancellation reason and charges

\* View booking status

\* View payment status

\* Submit service reviews

\* View booking history



\---



🛠️ Provider Features



\* Provider registration and login

\* JWT authentication

\* Provider profile management

\* Create services

\* Update services

\* Delete services

\* Manage service pricing

\* View incoming bookings

\* Approve bookings

\* Reject bookings

\* Provide rejection reasons

\* Mark bookings as completed

\* Track provider earnings

\* View provider earning reports



\---



👑 Admin Features



Dashboard



The admin dashboard provides an overview of the platform including:



\* Total users

\* Total providers

\* Total services

\* Total bookings

\* Completed bookings

\* Cancelled bookings

\* Total reviews

\* Platform revenue

\* Today's revenue

\* Monthly revenue

\* Revenue overview

\* Booking status distribution

\* Monthly booking statistics

\* User growth

\* Top services

\* Top providers

\* Recent bookings

\* Recent reviews



Management



Administrators can manage:



\* Users

\* Providers

\* Services

\* Bookings

\* Reviews



Reports



The application includes reporting modules for:



\* Booking Report

\* Revenue Report

\* Provider Earnings Report

\* User Report

\* Service Report



Reports support filtering and provide export functionality where implemented.



🔐 Authentication \& Authorization



The application uses JWT (JSON Web Token) based authentication.



The authentication flow is:





User Login

&#x20;   │

&#x20;   ▼

ASP.NET Core API

&#x20;   │

&#x20;   ▼

Validate Credentials

&#x20;   │

&#x20;   ▼

Generate JWT

&#x20;   │

&#x20;   ▼

React Application

&#x20;   │

&#x20;   ▼

Store Authentication Token

&#x20;   │

&#x20;   ▼

Send JWT with API Requests





Role-based access is used to separate functionality between:



User

Provider

Admin





Protected API endpoints require valid authentication and appropriate authorization.



🏗️ Architecture



The backend follows Clean Architecture principles.





Smart Services

│

├── SmartService.Domain

│   ├── Entities

│   ├── Enums

│   └── Core Business Models

│

├── SmartService.Application

│   ├── DTOs

│   ├── Interfaces

│   ├── Services

│   └── Application Logic

│

├── SmartService.Infrastructure

│   ├── Entity Framework Core

│   ├── Database Configuration

│   ├── Repositories

│   └── External Implementations

│

└── SmartServices.API

&#x20;   ├── Controllers

&#x20;   ├── Authentication

&#x20;   ├── Middleware

&#x20;   └── API Configuration



The React frontend communicates with the ASP.NET Core Web API through REST endpoints.



🧰 Technology Stack



Backend



| Technology            | Purpose                   |

| --------------------- | ------------------------- |

| C#                    | Programming Language      |

| ASP.NET Core Web API  | Backend API               |

| Entity Framework Core | ORM                       |

| SQL Server            | Database                  |

| JWT                   | Authentication            |

| LINQ                  | Data querying             |

| Swagger               | API documentation/testing |

| Clean Architecture    | Application architecture  |



Frontend



| Technology | Purpose              |

| ---------- | -------------------- |

| React.js   | Frontend framework   |

| JavaScript | Programming language |

| Axios      | API communication    |

| Bootstrap  | UI styling           |

| Chart.js   | Dashboard charts     |



Reporting



\* Excel export

\* PDF export

\* Filtering

\* Revenue analysis

\* Booking analysis

\* Provider earnings analysis



📊 Booking Lifecycle



A booking follows a defined lifecycle:



Booking Created

&#x20;     │

&#x20;     ▼

Waiting for Confirmation

&#x20;     │

&#x20;     ├──────────────► Rejected

&#x20;     │

&#x20;     ▼

Approved

&#x20;     │

&#x20;     ▼

Completed





A booking can also be cancelled according to the application's cancellation rules.



The system records information such as:



\* Booking date

\* Appointment date

\* Status

\* Address

\* Notes

\* Cancellation reason

\* Cancellation charge

\* Approval date

\* Rejection date

\* Completion date

\* Service price

\* Platform commission

\* Provider amount

\* Payment status

\* Payment ID

\* Payment date



💰 Revenue \& Commission



The platform maintains financial information at the booking level.



Each booking can contain:





Service Price

&#x20;     │

&#x20;     ├── Platform Commission

&#x20;     │

&#x20;     └── Provider Amount



This information is used for:



\* Platform revenue

\* Provider earnings

\* Revenue reports

\* Provider earning reports

\* Dashboard analytics



📈 Admin Analytics



The dashboard provides visual analytics using charts.



Current analytics include:



1. Revenue Overview



Displays platform revenue generated from completed bookings.



2\. Booking Overview



Displays the distribution of booking statuses.



3\. Monthly Bookings



Shows booking volume across months.



4\. User Growth



Displays new user registrations over time.



5\. Top Services



Shows services with the highest booking/revenue activity.



6\. Top Providers



Shows providers based on booking/earning performance.



7\. Recent Activity



Displays:



\* Recent bookings

\* Recent customer reviews



📁 Project Structure





SmartServices.API/

│

├── SmartService.Application/

│

├── SmartService.Domain/

│

├── SmartService.Infrastructure/

│

├── SmartServices.API/

│

├── smart-service-ui/

│   ├── public/

│   ├── src/

│   ├── package.json

│   └── package-lock.json

│

├── SmartServices.API.sln

├── .gitignore

└── .editorconfig





⚙️ Getting Started



Prerequisites



Install the following:



\* .NET SDK

\* Visual Studio

\* SQL Server

\* Node.js

\* npm

\* Git



1\. Clone the Repository



git clone https://github.com/nithishdking/smart-services-marketplace.git



Navigate to the project:



cd smart-services-marketplace





2\. Configure the Backend



Open:



SmartServices.API/



Configure your local development settings in:



appsettings.Development.json



Example:



json

{

&#x20; "ConnectionStrings": {

&#x20;   "DefaultConnection": "YOUR\_CONNECTION\_STRING"

&#x20; },

&#x20; "Jwt": {

&#x20;   "Key": "YOUR\_DEVELOPMENT\_JWT\_KEY",

&#x20;   "Issuer": "SmartServiceApp",

&#x20;   "Audience": "SmartServiceUsers",

&#x20;   "DurationInMinutes": 60

&#x20; }

}



Do not commit real credentials, passwords, API keys, or production secrets to GitHub.





3\. Configure the Database



Create the SQL Server database and update the connection string.



Run Entity Framework migrations:



bash

dotnet ef database update





Alternatively, use the Package Manager Console in Visual Studio.





4\. Run the Backend



Navigate to the API project:



bash

cd SmartServices.API





Run:



bash

dotnet run





Swagger can then be used to test the available APIs.





5\. Run the React Frontend



Open another terminal:



bash

cd smart-service-ui



Install dependencies:



bash

npm install





Start the application:



bash

npm start



The React application will run using the development server.





🔄 Application Flow



&#x20;                   SMART SERVICES

&#x20;                         │

&#x20;            ┌────────────┼────────────┐

&#x20;            │            │            │

&#x20;          User        Provider       Admin

&#x20;            │            │            │

&#x20;            ▼            ▼            ▼

&#x20;       React Client ────────────────► API

&#x20;                         │

&#x20;                         ▼

&#x20;                 ASP.NET Core

&#x20;                         │

&#x20;                         ▼

&#x20;                   Application

&#x20;                         │

&#x20;                         ▼

&#x20;                     Domain

&#x20;                         │

&#x20;                         ▼

&#x20;                  Infrastructure

&#x20;                         │

&#x20;                         ▼

&#x20;                    SQL Server





🔒 Security Considerations



The application implements:



\* JWT authentication

\* Role-based authorization

\* Protected API endpoints

\* Server-side validation

\* Separation of application layers

\* Environment-specific configuration



Sensitive configuration values should be stored outside the source code in production environments.



📌 Current Version



Version: `v1.0.0`



The current version represents the completed core application flow including:



\* Customer functionality

\* Provider functionality

\* Admin functionality

\* Booking workflow

\* Reviews

\* Revenue and earning reports

\* Excel/PDF reporting

\* Admin dashboard

\* Dashboard analytics

\* React frontend

\* ASP.NET Core backend



🔮 Future Improvements



Planned improvements include:



\* 🤖 AI-powered service recommendation

\* 🤖 AI-based service assistant

\* ☁️ Azure deployment

\* 💳 Production payment gateway integration

\* 📧 Email notifications

\* 📱 Improved mobile responsiveness

\* 🔔 Real-time notifications

\* 📊 Advanced analytics

\* ⚡ Performance optimization

\* 🔐 Production-grade secret management



👨‍💻 Developer



Nithish Kumar



Computer Science Graduate

ASP.NET Core | React | SQL Server | Full-Stack Development



📄 License



This project is currently intended as a portfolio and learning project.



