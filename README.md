# 🔍 Background Remover API

A Node.js and Express-based API that removes the background from uploaded images using the [ClipDrop API](https://clipdrop.co/apis/remove-background). Users are authenticated by Clerk and have limited credits to process images.

---

## 📸 Screenshot

<!-- Replace 'screenshot.png' with actual uploaded image path -->
[App Screenshot](./Screenshot%20(413).png)
[App Screenshot](./Screenshot%20(414).png)
[App Screenshot](./Screenshot%20(415).png)
[App Screenshot](./Screenshot%20(416).png)

---

## 🚀 Features

- Upload image via form
- Remove image background using ClipDrop API
- User credit system (limits background removals)
- Automatic image conversion to base64
- Credit deduction after successful removal
- Error handling and toast notifications

---

## ⚙️ Tech Stack

- **Frontend**: React / Next.js (if any)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: Clerk.dev
- **File Uploads**: Multer (MemoryStorage or DiskStorage)
- **External API**: ClipDrop Remove Background

---

## 📦 API Reference

### `POST /api/removebg`

**Request:**
- `multipart/form-data` with field `image`
- Body JSON:
  ```json
  {
    "clerkId": "user_clerk_id"
  }
