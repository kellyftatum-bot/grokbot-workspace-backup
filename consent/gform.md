# Bonneville Equipment – Employee Photo, Likeness & AI Use Consent (Google Form Content)

**Important note:** The connected Google tools can't create a native Google Form or add questions to one, so this is a Google Doc with the exact form content, laid out question by question. To make the real form, you have two options: (1) build it by hand in Google Forms using the questions below, or (2) run the Apps Script in the **Appendix**. It builds the whole form in about a minute, with every question already set to required, and saves it in this folder. The form isn't shared or sent until you choose to do that.

Prepared for: Kelly Ferguson, Sales Administrator (kelly@bec1.com) · Rev. 10/2026

*Draft template. Have HR and legal counsel review it before use. Publicity, privacy, and AI laws vary and change, and this form is not legal advice.*

---

## Form settings (recommended)

- **Title:** Bonneville Equipment – Employee Photo, Likeness & AI Use Consent
- **Collect email addresses:** Verified (requires a Google sign-in, so each response is tied to the employee's account). Use "Responder input" instead if employees don't have Google accounts.
- **Send responders a copy of their response:** On (this gives the employee their own copy)
- **Allow response editing:** Off (to change their choices, employees submit a new form or notify HR in writing)
- **Responses:** Link to a new Google Sheet, kept in HR's restricted Drive
- **Required questions:** Every question marked **[Required]** below

## Form description (shown at the top)

Bonneville Equipment (Kubota dealer: Sandy, Springville, and Washington, Utah) loves showing the people behind our business. This form asks whether we may use your photo, image, or likeness in company social media and marketing. It also asks, as separate questions, whether you're comfortable with those images being enhanced or altered using artificial intelligence (AI) tools. Each choice is separate, and participation is completely voluntary. Declining will have no effect on your employment. Questions? Contact Kelly Ferguson, Sales Administrator, at kelly@bec1.com.

**Definitions:** "Likeness" means your photo, video, image, or any other recognizable depiction of you (for example, your face, body, or voice as captured in a photo or video). "Company channels" means Bonneville Equipment's Facebook, Instagram, YouTube, TikTok, company website, and other marketing and advertising materials, whether online or in print. Examples include email newsletters, print ads, flyers, brochures, signage, and event or trade-show displays.

---

## Section 1 – Employee Information

**Q1. Employee full name** — Short answer — [Required]

**Q2. Department** — Short answer — [Required]

**Q3. Store location** — Multiple choice — [Required]

- Sandy
- Springville
- Washington
- Other (please specify)

**Q4. Are you under 18 years of age?** — Multiple choice — [Required]

- No, I am 18 or older
- Yes, I am under 18 (a parent or legal guardian must also sign a paper copy of this form, which HR will provide)

---

## Section 2 – Your Choices

**Q5. Photo & likeness use on social media and marketing** — Multiple choice — [Required]

*Help text:* May Bonneville Equipment take and use photos or video that include your likeness on company channels (Facebook, Instagram, YouTube, TikTok, the website, and other marketing)?

- Yes, I consent
- No, I do not consent

**Q6. Basic AI enhancement** — Multiple choice — [Required]

*Help text:* May the company use AI-assisted editing tools to make basic improvements to images of you? This covers lighting and color correction, sharpening, cropping, background cleanup or removal of distractions, and light retouching. Basic enhancement does not change who you are, how you look in any significant way, or what you are shown doing. (If you answered No to Q5, choose No here.)

- Yes, I consent
- No, I do not consent

**Q7. Significant AI alteration or AI-generated content using my likeness** — Multiple choice — [Required]

*Help text:* May the company use AI to make more significant changes or to create new content using your likeness? Examples: placing you in a different setting or scene, changing your clothing, pose, or expression, combining your image with other images, or generating new images or video that depict you (including AI avatars). Consenting to Q6 does not mean consenting to Q7. (If you answered No to Q5, choose No here.)

- Yes, I consent
- No, I do not consent

**Q8. Name & tagging preference** — Multiple choice — [Required]

- You may use my first and last name and may tag my personal social media accounts
- You may use my first name only. Please do not tag my personal accounts
- Please do not name or tag me

**Q9. Personal social media handle(s), if tagging is OK** — Short answer — Optional

---

## Section 3 – Terms of This Consent

*(Shown as a text/description block before the acknowledgment.)*

- **Voluntary.** Participation is completely voluntary. Saying no, choosing only some options, or later revoking your consent will have no effect on your employment. That includes pay, hours, scheduling, evaluations, and opportunities for promotion.
- **No compensation.** You will not receive payment, royalties, or other compensation for the use of your likeness. Photos and videos created by or for the company are company property, subject to the choices you make on this form.
- **How long consent lasts.** Your consent begins on the date you submit this form. It stays in effect until you revoke it in writing or your employment ends (see "Leaving the company" below). You may submit a new form at any time to change your choices.
- **How to revoke or change consent.** Give written notice to HR (a signed letter or an email to HR stating what you are revoking). Revocation applies to future posts and materials only. For content already published, the company will remove or stop using it where reasonably possible, such as by deleting or archiving posts on company-controlled accounts. The company cannot recall printed materials already distributed or control copies that others have shared or saved.
- **Leaving the company.** When your employment ends, the company will stop creating new content featuring you and will not use your likeness in new AI-altered or AI-generated content. Content published before your last day may remain on company channels unless you ask HR in writing to remove it. If you do, the revocation terms above apply.
- **Safeguards.** Whatever you choose, we will not use AI to make you appear to say or do something you did not say or do, to endorse a product or position you have not agreed to, or to depict you in a misleading, embarrassing, or offensive way. We will not create an AI copy of your voice without separate written consent.
- **Respect and privacy.** The company will use images of you in a professional and respectful manner. We will not publish your home address, personal phone number, or other private information, and we will not sell your likeness to third parties.

---

## Section 4 – Acknowledgment & Electronic Signature

**Q10. Acknowledgment** — Checkbox (must be checked) — [Required]

- I have read and understand this form. I made my choices voluntarily, and I understand I may change or revoke my consent at any time by giving written notice to HR.

**Q11. Electronic signature: type your full legal name** — Short answer — [Required]

*Help text:* Typing your name here serves as your electronic signature and has the same effect as signing a paper copy of this form.

**Q12. Date** — Date — [Required]

---

## Section 5 – For HR Use Only (employees, please leave blank)

*Recommended alternative:* Hide these fields from employees. Delete this section from the form and add **HR Received By**, **Date Received**, **Filed in personnel file (Y/N)**, **Marketing notified (Y/N)**, and **Revocation received (date)** as extra columns in the linked responses Sheet.

**Q13. HR received by (name and title)** — Short answer — Optional

**Q14. Date received by HR** — Date — Optional

---

## Appendix – Apps Script that builds this Google Form automatically

1. While signed in to your work Google account, go to **script.google.com** and click **New project**.
2. Delete the sample code, paste in everything below, and click **Save**.
3. Select **createConsentForm** and click **Run**. Approve the Google permission prompt (the script only needs access to your own Forms and Drive).
4. Open **Execution log** to find the editor link and the respondent link. The form is saved in the Grok Bot/Forms folder and isn't shared with anyone.

```
function createConsentForm() {
  var form = FormApp.create("Bonneville Equipment - Employee Photo, Likeness & AI Use Consent");
  form.setDescription(
    "Bonneville Equipment (Kubota dealer: Sandy, Springville, and Washington, Utah) loves showing the people behind our business. " +
    "This form asks whether we may use your photo, image, or likeness in company social media and marketing. It also asks, as separate " +
    "questions, whether you are comfortable with those images being enhanced or altered using artificial intelligence (AI) tools. " +
    "Each choice is separate, and participation is completely voluntary. Declining will have no effect on your employment. " +
    "Questions? Contact Kelly Ferguson, Sales Administrator, kelly@bec1.com.\n\n" +
    "Likeness means your photo, video, image, or any other recognizable depiction of you. Company channels means Bonneville " +
    "Equipment's Facebook, Instagram, YouTube, TikTok, company website, and other marketing and advertising materials, whether online or in print.\n\n" +
    "Draft template: have HR and legal counsel review it before use.");
  form.setCollectEmail(true);
  form.setAllowResponseEdits(false);
  form.setProgressBar(true);
  var YN = ["Yes, I consent", "No, I do not consent"];

  form.addPageBreakItem().setTitle("Section 1 - Employee Information");
  form.addTextItem().setTitle("Employee full name").setRequired(true);
  form.addTextItem().setTitle("Department").setRequired(true);
  form.addMultipleChoiceItem().setTitle("Store location")
    .setChoiceValues(["Sandy", "Springville", "Washington"]).showOtherOption(true).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Are you under 18 years of age?")
    .setChoiceValues(["No, I am 18 or older",
      "Yes, I am under 18 (a parent or legal guardian must also sign a paper copy of this form, which HR will provide)"])
    .setRequired(true);

  form.addPageBreakItem().setTitle("Section 2 - Your Choices");
  form.addMultipleChoiceItem().setTitle("Photo & likeness use on social media and marketing")
    .setHelpText("May Bonneville Equipment take and use photos or video that include your likeness on company channels (Facebook, Instagram, YouTube, TikTok, the website, and other marketing)?")
    .setChoiceValues(YN).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Basic AI enhancement")
    .setHelpText("May the company use AI-assisted editing tools to make basic improvements to images of you? This covers lighting and color correction, sharpening, cropping, background cleanup or removal of distractions, and light retouching. Basic enhancement does not change who you are, how you look in any significant way, or what you are shown doing. (If you answered No above, choose No here.)")
    .setChoiceValues(YN).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Significant AI alteration or AI-generated content using my likeness")
    .setHelpText("May the company use AI to make more significant changes or to create new content using your likeness? Examples: placing you in a different setting or scene, changing your clothing, pose, or expression, combining your image with other images, or generating new images or video that depict you (including AI avatars). Consenting to basic enhancement does not mean consenting to this. (If you answered No to photo use, choose No here.)")
    .setChoiceValues(YN).setRequired(true);
  form.addMultipleChoiceItem().setTitle("Name & tagging preference")
    .setChoiceValues(["You may use my first and last name and may tag my personal social media accounts",
      "You may use my first name only. Please do not tag my personal accounts",
      "Please do not name or tag me"]).setRequired(true);
  form.addTextItem().setTitle("Personal social media handle(s), if tagging is OK").setRequired(false);

  form.addPageBreakItem().setTitle("Section 3 - Terms of This Consent");
  form.addSectionHeaderItem().setTitle("Please read before signing").setHelpText(
    "VOLUNTARY: Participation is completely voluntary. Saying no, choosing only some options, or later revoking your consent will have no effect on your employment. That includes pay, hours, scheduling, evaluations, and opportunities for promotion.\n\n" +
    "NO COMPENSATION: You will not receive payment, royalties, or other compensation for the use of your likeness. Photos and videos created by or for the company are company property, subject to the choices you make on this form.\n\n" +
    "HOW LONG CONSENT LASTS: Your consent begins on the date you submit this form. It stays in effect until you revoke it in writing or your employment ends. You may submit a new form at any time to change your choices.\n\n" +
    "HOW TO REVOKE OR CHANGE CONSENT: Give written notice to HR (a signed letter or an email to HR stating what you are revoking). Revocation applies to future posts and materials only. For content already published, the company will remove or stop using it where reasonably possible, such as by deleting or archiving posts on company-controlled accounts. The company cannot recall printed materials already distributed or control copies that others have shared or saved.\n\n" +
    "LEAVING THE COMPANY: When your employment ends, the company will stop creating new content featuring you and will not use your likeness in new AI-altered or AI-generated content. Content published before your last day may remain on company channels unless you ask HR in writing to remove it. If you do, the revocation terms above apply.\n\n" +
    "SAFEGUARDS: We will not use AI to make you appear to say or do something you did not say or do, to endorse a product or position you have not agreed to, or to depict you in a misleading, embarrassing, or offensive way. We will not create an AI copy of your voice without separate written consent.\n\n" +
    "RESPECT AND PRIVACY: Images of you will be used in a professional and respectful manner. We will not publish your home address, personal phone number, or other private information, and we will not sell your likeness to third parties.");

  form.addPageBreakItem().setTitle("Section 4 - Acknowledgment & Electronic Signature");
  form.addCheckboxItem().setTitle("Acknowledgment")
    .setChoiceValues(["I have read and understand this form. I made my choices voluntarily, and I understand I may change or revoke my consent at any time by giving written notice to HR."])
    .setRequired(true);
  form.addTextItem().setTitle("Electronic signature: type your full legal name")
    .setHelpText("Typing your name here serves as your electronic signature and has the same effect as signing a paper copy of this form.")
    .setRequired(true);
  form.addDateItem().setTitle("Date").setRequired(true);

  form.addPageBreakItem().setTitle("Section 5 - For HR Use Only (employees, please leave blank)");
  form.addTextItem().setTitle("HR received by (name and title)").setRequired(false);
  form.addDateItem().setTitle("Date received by HR").setRequired(false);

  DriveApp.getFileById(form.getId()).moveTo(DriveApp.getFolderById("1XReYm6tZooXVIi9BiaPVklLZIOWX6u2I"));
  Logger.log("Edit the form: " + form.getEditUrl());
  Logger.log("Respondent link (not shared yet): " + form.getPublishedUrl());
}
```
