# Contact Form Email Setup Guide

## Overview
The contact form now supports:
- ✅ Sending emails to the user (confirmation)
- ✅ Sending emails to the owner (notification)
- ✅ Saving form data to localStorage as backup
- ✅ Form validation and error handling

## Setup Steps

### 1. Install EmailJS
```bash
npm install @emailjs/browser
```

### 2. Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Create a new email service (Gmail, Outlook, etc.)
4. Create email templates
5. Get your credentials:
   - **Service ID**: Your email service identifier
   - **Public Key**: Your public API key
   - **Template ID**: Your email template identifier

### 3. Update Service Credentials
Edit `src/services/contactService.js` and replace:

```javascript
const EMAILJS_SERVICE_ID = "service_zaptro"; // Replace with your service ID
const EMAILJS_TEMPLATE_ID = "template_contact"; // Replace with your template ID
const EMAILJS_PUBLIC_KEY = "your_public_key_here"; // Replace with your public key
```

### 4. Create Email Templates in EmailJS

**Template 1: User Confirmation Email**
- **Name**: User Confirmation
- **Subject**: We received your message
- **Body**:
```
Hi {{user_name}},

Thank you for contacting Zaptro! We received your message and will get back to you soon.

Your Message:
Subject: {{user_subject}}
{{user_message}}

Best regards,
Zaptro Team
```

**Template 2: Owner Notification Email**
- **Name**: Owner Notification
- **Subject**: New Contact Form Submission
- **Body**:
```
New Contact Form Submission:

Name: {{user_name}}
Email: {{user_email}}
Phone: {{user_phone}}
Subject: {{user_subject}}
Message: {{user_message}}

---
Reply to: {{user_email}}
```

## How It Works

### Data Flow:
1. User fills contact form
2. Form validates input
3. On submit:
   - Emails sent to user (confirmation)
   - Emails sent to owner (notification)
   - Data saved to localStorage as backup
4. Success/error message shown to user

### Data Storage:

**localStorage Keys:**
- `contact_submissions` - Array of all contact form submissions
- Each submission includes:
  - `name`, `email`, `phone`, `subject`, `message`
  - `submittedAt` - ISO timestamp
  - `id` - Unique submission ID

### Service Functions:

```javascript
// Send emails to user and owner
await sendContactEmail(formData)

// Save form data to localStorage
saveContactFormData(formData)

// Retrieve all submissions
const submissions = getContactSubmissions()

// Clear all submissions
clearContactSubmissions()
```

## Alternative: Backend Email Solution

If you want to use your own backend instead of EmailJS:

1. Create an API endpoint: `POST /api/contact`
2. Replace `sendContactEmail()` with your API call:

```javascript
export const sendContactEmail = async (formData) => {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  return await response.json();
};
```

3. Backend should:
   - Send emails using nodemailer/sendgrid
   - Save to database
   - Return success/error response

## Testing

1. Fill out contact form
2. Submit and check:
   - ✓ User email received
   - ✓ Owner email received
   - ✓ Data in localStorage (`contact_submissions`)
   - ✓ Success message shows

## Troubleshooting

**Emails not sending?**
- Check EmailJS credentials in `contactService.js`
- Verify email service is connected
- Check browser console for errors
- Verify template IDs match

**localStorage data not saving?**
- Check browser localStorage settings
- Clear cache and try again
- Check console for localStorage errors

**Rate limiting?**
- EmailJS free plan has limits
- Consider upgrading or using backend solution

## Security Notes

⚠️ **Important:**
- **Public Key** is safe to expose in frontend code
- **Service ID** and **Template ID** are also safe
- For backend solution, keep API secrets secure
- Always validate data on backend if using API
- Consider CAPTCHA for spam prevention

## Next Steps

1. Install EmailJS: `npm install @emailjs/browser`
2. Set up EmailJS account and get credentials
3. Update service credentials in `src/services/contactService.js`
4. Create email templates in EmailJS dashboard
5. Test the contact form

The form is now ready to send emails! 🎉
