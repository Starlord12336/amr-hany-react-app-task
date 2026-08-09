# React Native Social App

A sample social mobile application built with React Native and Expo as part of the React Native technical task.

## Features

- View a list of posts
- View post details
- View comments for each post
- Navigate between Home and Post Details screens
- Pull to refresh posts
- Loading states
- Error handling with retry
- Responsive and reusable UI components

## Tech Stack

- React Native
- Expo
- Expo Router
- TypeScript
- Axios
- GoRest REST API

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   └── post/
│       └── [id].tsx
│
├── components/
│   └── PostCard.tsx
│
└── services/
    └── api.ts
```

### Main parts

**`src/app/index.tsx`**

The Home screen. It requests the posts from the API and displays them using `FlatList`.

**`src/app/post/[id].tsx`**

The Post Details screen. It receives the selected post ID through the route, then loads the post and its comments.

**`src/components/PostCard.tsx`**

A reusable component responsible for displaying an individual post.

**`src/services/api.ts`**

Contains the API communication logic. Keeping API requests separate from the UI makes the application easier to maintain.

**`src/app/_layout.tsx`**

Defines the application's navigation stack using Expo Router.

## API

The application uses the GoRest API provided in the task.

Posts:

```text
https://gorest.co.in/public/v2/posts
```

Post details:

```text
https://gorest.co.in/public/v2/posts/{id}
```

Comments:

```text
https://gorest.co.in/public/v2/posts/{id}/comments
```

## Data Flow

### Home

```text
Home Screen
    ↓
getPosts()
    ↓
GoRest API
    ↓
Posts
    ↓
FlatList
    ↓
PostCard
```

### Post Details

```text
User selects a post
        ↓
Expo Router
        ↓
/post/{id}
        ↓
Get post + comments
        ↓
Display post and comments
```

## Running the Project

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Then open the application using Expo Go.

## Error Handling

The application handles API loading and failure states.

If a request fails, the user receives an error message and can retry the request.

## UI Decisions

The UI uses simple cards, spacing, typography, and placeholder avatars to create a clean social-media style interface.

The API provides a `user_id` for posts rather than a user avatar, so the current implementation uses a generated placeholder avatar based on the user ID.

## Screenshots

### Home

![Home Screen](./ScreenShots/Homepage.jpeg)

### Post Details

![Post Details](./ScreenShots/Post.jpeg)

## Future Improvements

If this application were developed further, I would consider:

- Fetching user profiles to display real names and avatars
- Pagination for a larger number of posts
- Better offline/network handling
- Image/avatar caching
- Unit and integration tests
- More detailed accessibility improvements

## Notes

This project was implemented as a technical assessment using the API and requirements provided in the task.
