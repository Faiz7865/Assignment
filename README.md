# Drag & Drop Form Builder — Laravel Blade

A modern, polished **Drag & Drop Form Builder** built entirely with **Laravel Blade**, vanilla JavaScript, and CSS. No React, Vue, or Angular — just clean, component-based Blade templates.

---

## 🚀 Project Setup

### Prerequisites
- PHP >= 7.3
- Composer
- Node.js (optional, only if you want to compile assets)

### Installation & Running

```bash
# 1. Install PHP dependencies
composer install

# 2. Copy environment file (if not already done)
cp .env.example .env

# 3. Generate application key
php artisan key:generate

# 4. Start the development server
php artisan serve
```

Then open **http://127.0.0.1:8000** in your browser. The Form Builder loads as the homepage.

> **Note:** No database setup is required. No `npm install` or asset compilation is needed — all CSS and JS are served from the `public/` directory.

---

## 🎨 Features

### Core Functionality
- **Drag & Drop** fields from a palette into the form canvas
- **Reorder** fields within the canvas via drag handles (powered by SortableJS)
- **Edit** any field's configuration with live preview updates
- **Duplicate** fields with all settings preserved
- **Delete** fields with a confirmation dialog
- **JSON Schema Generation** — click "Next" to generate and preview the complete form schema

### 18 Field Types
| Category | Fields |
|----------|--------|
| **Input** | Text, Textarea, Number, Email, Phone |
| **Choice** | Dropdown, Radio Buttons, Checkboxes |
| **Other** | Date Picker, File Upload |
| **Layout** | Title, Description, New Line, Page Break, Hidden Field |
| **Location** | State, City, State & City Combined |

### Bonus Features
- ✅ **Undo / Redo** (Ctrl+Z / Ctrl+Y) with 50-step history
- ✅ **Preview Mode** — toggle to see the form as end-users would
- ✅ **LocalStorage Persistence** — form state survives page refreshes
- ✅ **Delete Confirmation** — modal confirmation before removing fields
- ✅ **Drag-Over Visual Feedback** — canvas highlights with indigo border when dragging
- ✅ **Toast Notifications** — feedback for add, duplicate, delete, undo/redo actions
- ✅ **Copy JSON to Clipboard** — one-click copy in the schema preview modal
- ✅ **Field Count** — live count displayed in the toolbar
- ✅ **Character Counter** — live counter on form title (200 char max)

---

## 📦 Drag & Drop Library

### [SortableJS v1.15.6](https://github.com/SortableJS/Sortable)

**Why SortableJS?**
1. **Zero dependencies** — no jQuery required, pure JavaScript
2. **Lightweight** — only ~10KB gzipped
3. **Touch support** — works on mobile and tablet devices
4. **Smooth animations** — built-in CSS animation support
5. **Ghost/Chosen classes** — easy visual feedback during drag
6. **Battle-tested** — 27k+ GitHub stars, actively maintained
7. **Framework-agnostic** — works perfectly with vanilla JS and Blade templates

SortableJS handles **reordering within the canvas**. The palette-to-canvas drag uses the native HTML5 Drag & Drop API for a clean separation of concerns.

---

## 🏗 Architecture

### Blade Components
All form field previews are built as reusable Blade components:

```
resources/views/components/form/
├── text-input.blade.php
├── textarea.blade.php
├── number-input.blade.php
├── email-input.blade.php
├── phone-input.blade.php
├── select.blade.php
├── radio.blade.php
├── checkbox.blade.php
├── date-picker.blade.php
├── file-upload.blade.php
├── title-field.blade.php
├── description-field.blade.php
├── newline-field.blade.php
├── pagebreak-field.blade.php
├── hidden-field.blade.php
├── state-field.blade.php
├── city-field.blade.php
└── statecity-field.blade.php
```

### File Structure
```
public/
├── css/form-builder.css    # Complete design system (CSS custom properties)
├── js/form-builder.js      # Core JS module (state, drag/drop, undo/redo)

resources/views/
├── form.blade.php           # Main form builder page
├── layouts/admin.blade.php  # Base layout
├── includes/css.blade.php   # CSS includes
└── components/form/         # Reusable Blade components
```

### State Management
All form state is maintained in a JavaScript array. Each field object contains:
```javascript
{
    id: "field_1234567890_abc12",
    type: "text",
    label: "Text Input",
    placeholder: "",
    required: false,
    cssClass: "",
    defaultValue: "",
    minCharacters: "",
    maxCharacters: "",
    options: [],
    order: 0
}
```

---

## 📋 Sample JSON Output

When clicking "Next", the following JSON schema is generated:

```json
{
  "formTitle": "Customer Feedback Survey",
  "submissionUrl": "http://127.0.0.1:8000/forms/submit",
  "totalFields": 5,
  "fields": [
    {
      "id": "field_1718034567890_ab1cd",
      "type": "title",
      "label": "Personal Information",
      "placeholder": "",
      "required": false,
      "cssClass": "",
      "defaultValue": "",
      "minCharacters": "",
      "maxCharacters": "",
      "options": [],
      "order": 0
    },
    {
      "id": "field_1718034567891_ef2gh",
      "type": "text",
      "label": "Full Name",
      "placeholder": "Enter your full name",
      "required": true,
      "cssClass": "",
      "defaultValue": "",
      "minCharacters": "2",
      "maxCharacters": "100",
      "options": [],
      "order": 1
    },
    {
      "id": "field_1718034567892_ij3kl",
      "type": "email",
      "label": "Email Address",
      "placeholder": "you@example.com",
      "required": true,
      "cssClass": "",
      "defaultValue": "",
      "minCharacters": "",
      "maxCharacters": "",
      "options": [],
      "order": 2
    },
    {
      "id": "field_1718034567893_mn4op",
      "type": "dropdown",
      "label": "How did you hear about us?",
      "placeholder": "",
      "required": false,
      "cssClass": "",
      "defaultValue": "",
      "minCharacters": "",
      "maxCharacters": "",
      "options": ["Google", "Social Media", "Friend", "Advertisement", "Other"],
      "order": 3
    },
    {
      "id": "field_1718034567894_qr5st",
      "type": "textarea",
      "label": "Additional Comments",
      "placeholder": "Share your thoughts...",
      "required": false,
      "cssClass": "",
      "defaultValue": "",
      "minCharacters": "",
      "maxCharacters": "500",
      "options": [],
      "order": 4
    }
  ]
}
```

---

## ✅ Assumptions

1. **No backend processing** — the form builder is purely frontend; JSON is generated client-side
2. **No database** — field data is stored in JavaScript memory and persisted to `localStorage`
3. **Bootstrap 5** — the project already includes Bootstrap; the form builder uses its own isolated CSS namespace (`fb-*`) to avoid conflicts
4. **SortableJS via CDN** — loaded from jsDelivr CDN for simplicity; can be installed via npm if preferred
5. **Responsive** — the layout switches to a single column at ≤1024px viewport width
6. **Modern browsers** — targets Chrome, Firefox, Safari, Edge (latest versions)

---

## 📝 License

MIT
