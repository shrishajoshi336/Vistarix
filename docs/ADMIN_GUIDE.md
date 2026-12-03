# Vistarix Admin Guide (Non-Technical)

Use this guide to publish articles, upload PDF checklists, and review consultation enquiries on your website.

---

## 1. Logging In

1. Open `/admin/login` on your website (for example, `https://yourdomain.com/admin/login`).
2. Enter your administrator email and password, then click **Sign in**.
3. If the password is entered incorrectly five times, sign-in pauses temporarily for security—wait 15 minutes and try again.
4. **Resetting your password:** There is no public "Forgot password" form for security. Ask your technical administrator to run `python -m app.scripts.create_admin` on the backend server to set a new password.
5. Always click **Sign out** when finished on a shared computer.

---

## 2. Writing and Publishing a Blog Post

1. From the top bar, click **Posts** → **New post**.
2. Enter a clear **Title** (the URL slug fills in automatically; you can edit it if needed) and choose a **Category** (such as `GST`, `TDS`, `Accounting`, `Income Tax`, or `Payroll`).
3. _(Optional)_ Leave **Excerpt** blank to auto-generate a summary, or write a short 1–2 sentence summary.
4. _(Optional)_ In the right panel, click **Upload cover image** (JPEG, PNG, or WebP, max 5 MB). **You must enter descriptive Alt text** explaining what the image shows for accessibility.
5. Write your article in the editor using **H2 / H3** subheadings, paragraphs, bold, italic, links, bulleted/numbered lists, or blockquotes. To add a picture inside the article, enter its Alt text first, then click **Insert image**.
6. Click **Preview** to inspect how the article looks before readers see it.
7. Click **Save draft** to save privately without publishing, or **Publish** to make it live immediately on `/blog`, `/sitemap.xml`, and `/blog/rss.xml`.
8. To hide a live article without deleting it, open the post and click **Unpublish**. To remove it permanently, use **Delete post** in the sidebar.

> **Content reminder:** Keep advice general and accurate. Mention the relevant assessment year or effective date inside time-sensitive blog posts rather than making promises of guaranteed refunds or zero penalties.

---

## 3. Uploading & Managing PDF Resources

1. Click **Documents** in the admin bar.
2. Enter a **Title**, a brief **Description**, choose a PDF file (maximum **10 MB**), and click **Upload PDF**.
3. Once at least one PDF is uploaded, the **Resources** link automatically appears in the website footer and lists all PDFs at `/resources`. When no PDFs exist, the footer hides the link automatically.
4. You can replace an updated PDF in place with **Replace PDF** or remove an outdated file with **Delete**.

---

## 4. Reading Enquiries

1. Click **Enquiries** in the admin bar to view every contact form submission, newest first.
2. Every submission is saved here even if an email notification experiences a temporary delay (shown under the **Email** status indicator).
3. After calling or emailing a prospective client back, click **Mark as handled** to keep track of open follow-ups.
