# GitHub Profile UI - Angular Application

A responsive GitHub profile page clone built with Angular 18, featuring real-time data integration with GitHub API and interactive contribution graphs.

![Angular](https://img.shields.io/badge/Angular-18-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Integration](#api-integration)
- [Technologies Used](#technologies-used)
- [Assignment Requirements](#assignment-requirements)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Responsive Design** - Mobile-first approach, works seamlessly on all devices
- **Real GitHub API Integration** - Fetches live user data, repositories, and events
- **Interactive Contribution Graph** - Visualizes GitHub contributions using Plotly.js
- **Functional Tabs** - Navigate between Overview, Repositories, Projects, Packages, and Stars
- **User Profile Sidebar** - Displays avatar, bio, location, and follower information
- **Popular Repositories** - Showcases top 6 repositories sorted by stars
- **Modern UI/UX** - Clean, GitHub-inspired interface with smooth transitions

## 🎯 Demo

The application displays a GitHub profile for the user `shreeramk` by default.

**Key Sections:**
- Header with search and navigation
- User profile sidebar with details
- Popular repositories grid
- Interactive contribution heatmap
- Tab navigation system

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher)
- **npm** (v9.x or higher)
- **Angular CLI** (v18.x)

```bash
# Check versions
node --version
npm --version
ng version
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd github-profile-ui
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Plotly.js (for contribution graph)

```bash
npm install plotly.js-dist-min
npm install --save-dev @types/plotly.js
```

## ⚙️ Configuration

### Proxy Configuration

The application uses a proxy to avoid CORS issues with GitHub API.

**proxy.conf.json** (already configured):
```json
{
  "/api": {
    "target": "https://api.github.com",
    "secure": true,
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

### Angular Configuration

The proxy is configured in **angular.json**:
```json
"serve": {
  "builder": "@angular-devkit/build-angular:dev-server",
  "options": {
    "proxyConfig": "proxy.conf.json"
  }
}
```

### Update Username

To display a different GitHub profile, update the username in **profile-page.component.ts**:

```typescript
ngOnInit(): void {
  // Change 'shreeramk' to any GitHub username
  this.githubService.getUser('YOUR_USERNAME').subscribe({...});
  this.githubService.getRepos('YOUR_USERNAME').subscribe({...});
}
```

## 🎮 Usage

### Development Server

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any source files.

### Build for Production

```bash
ng build --prod
```

The build artifacts will be stored in the `dist/` directory.

### Running Tests

```bash
# Unit tests
ng test

# End-to-end tests
ng e2e
```

### Code Linting

```bash
ng lint
```

## 📁 Project Structure

```
github-profile-ui/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   │   ├── header.component.ts
│   │   │   │   ├── header.component.html
│   │   │   │   └── header.component.css
│   │   │   ├── sidebar/
│   │   │   │   ├── sidebar.component.ts
│   │   │   │   ├── sidebar.component.html
│   │   │   │   └── sidebar.component.css
│   │   │   ├── repo-card/
│   │   │   │   ├── repo-card.component.ts
│   │   │   │   ├── repo-card.component.html
│   │   │   │   └── repo-card.component.css
│   │   │   ├── contribution-graph/
│   │   │   │   ├── contribution-graph.component.ts
│   │   │   │   ├── contribution-graph.component.html
│   │   │   │   └── contribution-graph.component.css
│   │   │   └── footer/
│   │   │       ├── footer.component.ts
│   │   │       ├── footer.component.html
│   │   │       └── footer.component.css
│   │   ├── pages/
│   │   │   └── profile-page/
│   │   │       ├── profile-page.component.ts
│   │   │       ├── profile-page.component.html
│   │   │       └── profile-page.component.css
│   │   ├── services/
│   │   │   └── github.service.ts
│   │   └── models/
│   │       └── github.models.ts
│   ├── assets/
│   ├── environments/
│   └── index.html
├── proxy.conf.json
├── angular.json
├── package.json
└── README.md
```

## 🔌 API Integration

### GitHub REST API v3

The application integrates with the following GitHub API endpoints:

#### 1. User Information
```
GET /users/{username}
```
Fetches user profile data including avatar, bio, location, company, etc.

#### 2. User Repositories
```
GET /users/{username}/repos?sort=stars&per_page=6
```
Retrieves top 6 repositories sorted by stars.

#### 3. User Events
```
GET /users/{username}/events/public?per_page=100
```
Fetches public events for contribution graph visualization.

### Rate Limiting

GitHub API has rate limits:
- **Unauthenticated requests**: 60 per hour
- **Authenticated requests**: 5,000 per hour

For production use, consider implementing GitHub OAuth authentication.

### API Service Structure

```typescript
// github.service.ts
export class GithubService {
  private BASE_URL = '/api/users';

  getUser(username: string): Observable<any>
  getRepos(username: string): Observable<any[]>
  getEvents(username: string): Observable<any[]>
  getAllRepos(username: string): Observable<any[]>
  getOrgs(username: string): Observable<any[]>
}
```

## 🛠️ Technologies Used

### Core Technologies
- **Angular 18** - Frontend framework
- **TypeScript 5.0** - Programming language
- **RxJS** - Reactive programming library
- **Plotly.js** - Data visualization library

### Styling
- **CSS3** - Custom styling
- **Flexbox & Grid** - Layout systems
- **Responsive Design** - Mobile-first approach

### Development Tools
- **Angular CLI** - Command line interface
- **Node.js & npm** - Package management
- **Git** - Version control

### API
- **GitHub REST API v3** - Data source
- **HttpClient** - Angular HTTP module

## 📝 Assignment Requirements

This project fulfills the following UptimeAI assignment requirements:

### ✅ Completed Requirements

1. **✅ Responsive UI Design** - Mobile and desktop responsive layout
2. **✅ User Profile API Integration** - Real-time GitHub user data
3. **✅ Contribution Graph API** - Interactive heatmap using Plotly.js
4. **✅ Functional Tabs** - Overview, Repositories, Projects, Packages, Stars
5. **✅ Popular Repositories** - Display top 6 repos with sorting
6. **✅ GitHub-like Styling** - CSS styling matching GitHub design

### API Endpoints Used

- ✅ User Profile: `https://api.github.com/users/{username}`
- ✅ User Repos: `https://api.github.com/users/{username}/repos`
- ✅ User Events: `https://api.github.com/users/{username}/events/public`

### Bonus Features Implemented

- Real-time data fetching (not mock data)
- Error handling and loading states
- Change detection optimization
- Type-safe TypeScript interfaces
- Modular component architecture

## 🐛 Troubleshooting

### Common Issues

#### 1. CORS Errors
**Problem**: Blocked by CORS policy when calling GitHub API

**Solution**: Ensure `proxy.conf.json` is properly configured and restart dev server:
```bash
ng serve
```

#### 2. Loading States Stuck
**Problem**: "Loading..." text never disappears

**Solution**: Add `ChangeDetectorRef` and force change detection:
```typescript
constructor(private cdr: ChangeDetectorRef) {}

this.loading = false;
this.cdr.detectChanges();
```

#### 3. Plotly Not Rendering
**Problem**: Contribution graph doesn't display

**Solution**: Ensure Plotly script is loaded in `index.html`:
```html
<script src="https://cdn.plot.ly/plotly-2.27.0.min.js"></script>
```

#### 4. 304 Status Codes
**Problem**: API returns 304 but no data displayed

**Solution**: Clear browser cache or add cache control headers:
```bash
Ctrl + Shift + R (Hard reload)
```

#### 5. Build Errors
**Problem**: Module not found errors during build

**Solution**: Clean install dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### GitHub API Rate Limiting

If you hit rate limits:
1. Wait for the limit to reset (check response headers)
2. Implement caching
3. Use GitHub Personal Access Token for authentication

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Follow Angular style guide
- Use TypeScript strict mode
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**ANKIT KUMAR**
- GitHub: [@CodeWithAnkit12](https://github.com/CodeWithAnkit12)
- Email: ankit.kumar.info36@gmail.com

## 🙏 Acknowledgments

- [GitHub](https://github.com) - For providing the REST API
- [Angular Team](https://angular.io) - For the amazing framework
- [Plotly.js](https://plotly.com/javascript/) - For data visualization
- [UptimeAI](https://uptimeai.com) - For the assignment opportunity

## 📞 Support

For support, email ankit.kumar.info36@gmail.com or open an issue in the repository.

---

**Note**: This application is for educational/assignment purposes only and is not affiliated with GitHub, Inc.

Made with ❤️ using Angular