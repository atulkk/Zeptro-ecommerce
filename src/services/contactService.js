// Contact Form Service - Handles email sending and data management
// import emailjs from "@emailjs/browser";

// Initialize EmailJS
// Note: Replace these with your actual EmailJS credentials from https://www.emailjs.com
const EMAILJS_SERVICE_ID = "service_zaptro"; // You need to create this
const EMAILJS_TEMPLATE_ID = "template_contact"; // You need to create this
const EMAILJS_PUBLIC_KEY = "your_public_key_here"; // Get from EmailJS dashboard

// Initialize EmailJS on app startup
export const initializeEmailJS = () => {
  try {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    console.log("EmailJS initialized successfully");
  } catch (error) {
    console.error("Failed to initialize EmailJS:", error);
  }
};

// Send contact form email to both user and owner
export const sendContactEmail = async (formData) => {
  try {
    // Prepare email data
    const emailParams = {
      to_email: formData.email, // Send to user
      user_name: formData.name,
      user_email: formData.email,
      user_phone: formData.phone,
      user_subject: formData.subject,
      user_message: formData.message,
      owner_email: "support@zaptro.com", // Owner email
    };

    // Send email to user (confirmation email)
    const userEmailResponse = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        ...emailParams,
        email_type: "user_confirmation",
      }
    );

    console.log("User confirmation email sent:", userEmailResponse);

    // Send email to owner (notification email)
    const ownerEmailResponse = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        ...emailParams,
        email_type: "owner_notification",
      }
    );

    console.log("Owner notification email sent:", ownerEmailResponse);

    return {
      success: true,
      message: "Email sent successfully to both user and owner",
    };
  } catch (error) {
    console.error("Error sending email:", error);
    return {
      success: false,
      message: "Failed to send email. Please try again.",
      error: error.message,
    };
  }
};

// Save contact form data to localStorage (as backup)
export const saveContactFormData = (formData) => {
  try {
    const existingData = JSON.parse(
      localStorage.getItem("contact_submissions") || "[]"
    );
    const newSubmission = {
      ...formData,
      submittedAt: new Date().toISOString(),
      id: Date.now(),
    };
    existingData.push(newSubmission);
    localStorage.setItem("contact_submissions", JSON.stringify(existingData));
    console.log("Contact form data saved to localStorage");
    return newSubmission;
  } catch (error) {
    console.error("Error saving form data:", error);
  }
};

// Get all contact submissions from localStorage
export const getContactSubmissions = () => {
  try {
    const data = JSON.parse(
      localStorage.getItem("contact_submissions") || "[]"
    );
    return data;
  } catch (error) {
    console.error("Error retrieving submissions:", error);
    return [];
  }
};

// Clear all contact submissions from localStorage
export const clearContactSubmissions = () => {
  try {
    localStorage.removeItem("contact_submissions");
    console.log("Contact submissions cleared");
  } catch (error) {
    console.error("Error clearing submissions:", error);
  }
};
