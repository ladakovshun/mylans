# **App Name**: Article Echo

## Core Features:

- Comment Creation: Allow users to post comments on articles, including text, rating, and status (draft/published).
- Comment Management: Enable admins and moderators to delete comments and mark them as spam. Authenticated users can modify their own comment's rating and status, within specified constraints. Implement role-based authorization using Gates and Policies.
- Article View: Enable authorized roles to change the number of views that have occurred on the article in a tool like chart.js or recharts.
- API Endpoints: Provide Sanctum-protected API endpoints for comment creation, update, and deletion with role restrictions. Unprotected endpoints are available for HTTP client usage, specifically to exercise GET/POST/PUT/DELETE functionality in conjunction with an HTTP tool.
- User Roles & Permissions: Implement role-based access control with admin, moderator, and user roles using Laravel's built-in authentication and authorization features. Create roles via Artisan tinker with Eloquent
- File Upload: Provide an interface for uploading files, displaying a list of uploaded files, and enabling download/delete actions. Implement an animated progress bar during file uploads.
- Event Invitation Mailable: Allows for sending an invitation for attending an event; the AI will make judgements on when to show it as part of a sequence of features the user will experience.

## Style Guidelines:

- Primary color: Slate blue (#778DA9) evoking sophistication and calm.
- Background color: Light gray (#E0E1DD) for a clean, modern feel.
- Accent color: Dusty rose (#E29587) for call-to-actions, emphasizing important actions, for warmth and personality.
- Body font: 'PT Sans', a humanist sans-serif, provides a contemporary and readable feel. Headline Font: 'Playfair', a modern sans-serif that works well in tandem.
- Use Font Awesome icons for visual representation of actions and navigation items.
- Implement a clean, grid-based layout with a focus on content readability and user experience.
- Use subtle transitions and animations to provide feedback and enhance user interaction.