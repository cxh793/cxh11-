
## 1. Architecture Design
```mermaid
graph TB
    A[Frontend React] --> B[Components]
    A --> C[Pages]
    A --> D[State Management]
    B --> E[Home Page]
    B --> F[Project Page]
    C --> G[Code Editor]
    C --> H[Project Cards]
    D --> I[Zustand Store]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端应用，使用浏览器端代码运行库
- Database: LocalStorage（用于存储学习进度）

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，展示项目列表 |
| /project/:id | 项目详情页，代码编辑器和运行环境 |

## 4. API Definitions
本项目为纯前端应用，无后端 API。

## 5. Server Architecture Diagram
本项目为纯前端应用，无后端服务器。

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    PROJECT ||--o{ BADGE : has
    PROJECT {
        string id
        string title
        string description
        string difficulty
        number duration
        string emoji
        string dataset
        string initialCode
    }
    BADGE {
        string id
        string name
        string emoji
        string projectId
    }
```

### 6.2 Data Definition Language
本项目使用 LocalStorage 存储数据，无需数据库表。
