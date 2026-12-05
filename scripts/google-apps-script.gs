/**
 * Google Apps Script — Consultation Lead Logger & Email Notifier
 *
 * Setup:
 * 1. Create a new Google Sheet (e.g. "Dr. Ritu Sandhu — Consultation Leads").
 * 2. Open Extensions -> Apps Script, delete the default code, and paste this file.
 * 3. Go to Project Settings -> Script Properties and add:
 *      - WEBHOOK_SECRET : a long random string (must match GOOGLE_SHEETS_WEBHOOK_SECRET)
 *      - DOCTOR_EMAIL   : drritu4179@gmail.com (optional; defaults to drritu4179@gmail.com)
 *      - SEND_PATIENT_CONFIRMATION : "true" or "false" (optional; defaults to "true")
 * 4. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Authorize permissions when prompted and copy the Web App URL into
 *    GOOGLE_SHEETS_WEBHOOK_URL (Cloudflare Worker secret / .dev.vars).
 */

const SHEET_NAME = "Leads";
const DEFAULT_DOCTOR_EMAIL = "drritu4179@gmail.com";
const HEADERS = ["Timestamp (IST)", "Name", "Email", "Phone", "Message", "Status"];

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const payload = JSON.parse(raw);

    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty("WEBHOOK_SECRET");
    if (expectedSecret && payload.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const name = sanitizeCell(payload.name);
    const email = sanitizeCell(payload.email);
    const phone = sanitizeCell(payload.phone || "");
    const message = sanitizeCell(payload.message);

    if (!name || !email || !message) {
      return jsonResponse({ ok: false, error: "Missing required fields" });
    }

    const timestamp = Utilities.formatDate(
      new Date(),
      "Asia/Kolkata",
      "yyyy-MM-dd HH:mm:ss"
    );

    // 1. Append lead to Google Sheet
    const sheet = getOrCreateLeadsSheet();
    sheet.appendRow([timestamp, name, email, phone || "—", message, "New"]);

    // 2. Email notification to the doctor
    const doctorEmail = props.getProperty("DOCTOR_EMAIL") || DEFAULT_DOCTOR_EMAIL;
    const subject = "New Consultation Request — " + name;
    const plainBody = [
      "You have received a new consultation request from the website.",
      "",
      "Name: " + name,
      "Email: " + email,
      "Phone: " + (phone || "Not provided"),
      "Submitted (IST): " + timestamp,
      "",
      "Message:",
      message,
    ].join("\n");

    const htmlBody =
      '<div style="font-family: -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif; color: #1f2d24; line-height: 1.6;">' +
      '<h2 style="margin: 0 0 12px; color: #2b4234;">New Consultation Request</h2>' +
      '<table style="border-collapse: collapse; width: 100%; max-width: 560px; margin-bottom: 16px;">' +
      rowHtml("Name", name) +
      rowHtml("Email", email) +
      rowHtml("Phone", phone || "Not provided") +
      rowHtml("Submitted (IST)", timestamp) +
      "</table>" +
      '<p style="margin: 0 0 6px; font-weight: 600;">Message:</p>' +
      '<div style="white-space: pre-wrap; padding: 12px 14px; background: #f6f3eb; border-left: 3px solid #5f7a67;">' +
      escapeHtml(message) +
      "</div>" +
      '<p style="margin-top: 16px; font-size: 12px; color: #5b665f;">Reply directly to this email to respond to ' +
      escapeHtml(name) +
      ". This lead has also been logged in your Google Sheet.</p>" +
      "</div>";

    MailApp.sendEmail({
      to: doctorEmail,
      replyTo: email,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      name: "Dr. Ritu Sandhu Clinic Website",
    });

    // 3. Optional confirmation email to the patient
    const sendConfirmation =
      (props.getProperty("SEND_PATIENT_CONFIRMATION") || "true").toLowerCase() === "true";
    if (sendConfirmation) {
      MailApp.sendEmail({
        to: email,
        replyTo: doctorEmail,
        subject: "We received your consultation request — Dr. Ritu Sandhu",
        body: [
          "Dear " + name + ",",
          "",
          "Thank you for reaching out to Dr. Ritu Sandhu's Classical Homeopathy clinic.",
          "We have received your consultation request and will get back to you within one working day.",
          "",
          "Clinic Hours: Mon – Sat · 11:00 – 19:00 · By appointment",
          "Direct Phone: +91 95 0108 5298",
          "",
          "Warm regards,",
          "Dr. Ritu Sandhu (BHMS)",
          "Classical Homeopathy & Holistic Care",
        ].join("\n"),
        name: "Dr. Ritu Sandhu — Classical Homeopathy",
      });
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function getOrCreateLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.setName(SHEET_NAME);
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Prevent spreadsheet formula injection (=, +, -, @)
function sanitizeCell(value) {
  const str = String(value || "").trim();
  if (/^[=+\-@]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function rowHtml(label, value) {
  return (
    "<tr>" +
    '<td style="padding: 6px 12px 6px 0; font-weight: 600; vertical-align: top; width: 130px;">' +
    escapeHtml(label) +
    "</td>" +
    '<td style="padding: 6px 0;">' +
    escapeHtml(value) +
    "</td>" +
    "</tr>"
  );
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
