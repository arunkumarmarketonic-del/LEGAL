# Vidhi Chambers — Custom WordPress Theme (PHP 8.2+ / Bootstrap 5.3)

## Overview
A lightweight, modular WordPress theme built without paid page builders (no Elementor Pro) or ACF dependencies. Uses native WordPress Custom Post Types, Taxonomies, Meta Boxes, Customizer APIs, and `$wpdb` secure enquiry storage.

## Installation
1. Copy the `vidhi-chambers` folder into `wp-content/themes/vidhi-chambers/`.
2. Ensure PHP 8.2+ and WordPress 6.4+ are running.
3. In **WP Admin → Appearance → Themes**, activate **Vidhi Chambers**.
4. Upon activation, the theme automatically:
   - Registers 5 Custom Post Types (`legal_service`, `practice_area`, `advocate`, `legal_article`, `legal_faq`).
   - Registers the `service_category` taxonomy and seeds all **18 initial legal service categories**.
   - Creates the `wp_vc_enquiries` database table for confidential enquiry storage.
   - Flushes permalink rewrite rules.
5. Go to **Settings → Permalinks** and select **Post name** (`/%postname%/`).

## Managing Content
- **Appearance → Customize → Chambers Contact & Compliance**: Configure office address, phone, email, enquiry notification email, hero copy, and BCI Rule 36 disclaimer.
- **Legal Services**: Add/edit services, assign to any of the 18 categories, and populate statutory provisions, procedural stages, and FAQs via native meta boxes.
- **Advocates & Team**: Add advocate profiles and check **Verified for Public Publication** before they appear publicly.
- **Chamber Enquiries**: View and manage client enquiries securely under **WP Admin → Chamber Enquiries**.

## Bar Council of India Rule 36 Compliance
- No client testimonials, success rates, or superiority claims are hardcoded.
- Advocate profiles remain hidden until verified via the `_vc_adv_verified` checkbox.
- Visitors see a non-blocking BCI informational disclosure bar and enquiry acknowledgement checkbox.
