/**
 * ============================================================
 *  Form Builder — Core JavaScript Module
 *  Drag & Drop Form Builder with SortableJS
 * ============================================================
 */

(function () {
    'use strict';

    /* ── State ───────────────────────────────────────────── */
    let formFields = [];
    let selectedFieldId = null;
    let undoStack = [];
    let redoStack = [];
    let isPreviewMode = false;
    let formSettings = {
        name: '',
        cssClass: '',
        description: '',
        notifyEmail: '',
        notifySubject: '',
        autoresponder: false,
        confirmType: 'message',
        redirectUrl: '',
        confirmMessage: '',
        maxSubmissions: '',
        expiryDate: '',
        requireLogin: false
    };

    function applySettingsToInputs() {
        if (!dom.settingsPanel) return;

        const nameEl = document.getElementById('settingsFormName');
        const cssEl = document.getElementById('settingsCssClass');
        const descEl = document.getElementById('settingsFormDesc');
        const emailEl = document.getElementById('settingsNotifyEmail');
        const subjectEl = document.getElementById('settingsNotifySubject');
        const autoresponderEl = document.getElementById('settingsAutoresponder');
        const confirmTypeEl = document.getElementById('settingsConfirmType');
        const redirectUrlEl = document.getElementById('settingsRedirectUrl');
        const confirmMsgEl = document.getElementById('settingsConfirmMessage');
        const maxSubEl = document.getElementById('settingsMaxSubmissions');
        const expiryEl = document.getElementById('settingsExpiryDate');
        const requireLoginEl = document.getElementById('settingsRequireLogin');

        if (nameEl) nameEl.value = formSettings.name || '';
        if (cssEl) cssEl.value = formSettings.cssClass || '';
        if (descEl) descEl.value = formSettings.description || '';
        if (emailEl) emailEl.value = formSettings.notifyEmail || '';
        if (subjectEl) subjectEl.value = formSettings.notifySubject || '';
        if (autoresponderEl) autoresponderEl.checked = !!formSettings.autoresponder;
        
        const confirmType = formSettings.confirmType || 'message';
        if (confirmTypeEl) confirmTypeEl.value = confirmType;
        if (redirectUrlEl) redirectUrlEl.value = formSettings.redirectUrl || '';
        if (confirmMsgEl) confirmMsgEl.value = formSettings.confirmMessage || '';

        const redirectUrlGroup = document.getElementById('settingsRedirectUrlGroup');
        const confirmMessageGroup = document.getElementById('settingsConfirmMessageGroup');

        if (confirmType === 'redirect') {
            if (redirectUrlGroup) redirectUrlGroup.style.display = 'block';
            if (confirmMessageGroup) confirmMessageGroup.style.display = 'none';
        } else {
            if (redirectUrlGroup) redirectUrlGroup.style.display = 'none';
            if (confirmMessageGroup) confirmMessageGroup.style.display = 'block';
        }

        if (maxSubEl) maxSubEl.value = formSettings.maxSubmissions || '';
        if (expiryEl) expiryEl.value = formSettings.expiryDate || '';
        if (requireLoginEl) requireLoginEl.checked = !!formSettings.requireLogin;
    }

    const FIELD_LABELS = {
        text: 'Text Input',
        textarea: 'Text Area',
        number: 'Number Input',
        email: 'Email Input',
        phone: 'Phone Input',
        dropdown: 'Dropdown',
        radio: 'Radio Buttons',
        checkbox: 'Checkboxes',
        date: 'Date Picker',
        file: 'File Upload',
        title: 'Title',
        description: 'Description',
        newline: 'New Line',
        pagebreak: 'Page Break',
        hidden: 'Hidden Field',
        state: 'State',
        city: 'City',
        statecity: 'State & City',
    };

    const FIELD_ICONS = {
        text: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
        textarea: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 14H14V21"/><path d="M3 3h18v18H3z"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="13" y2="12"/></svg>',
        number: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>',
        email: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
        phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>',
        dropdown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>',
        radio: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4" fill="currentColor"/></svg>',
        checkbox: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>',
        date: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        file: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
        title: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3v18"/><path d="M18 3v18"/><path d="M6 12h12"/></svg>',
        description: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>',
        newline: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 18L21 14L17 10"/><path d="M3 6h18"/><path d="M3 14h18"/></svg>',
        pagebreak: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>',
        hidden: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
        state: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
        city: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>',
        statecity: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    };

    /* ── DOM References ──────────────────────────────────── */
    const dom = {};

    function cacheDom() {
        dom.formTitle = document.getElementById('fbFormTitle');
        dom.titleCount = document.getElementById('fbTitleCount');
        dom.canvas = document.getElementById('fbCanvas');
        dom.canvasFields = document.getElementById('fbCanvasFields');
        dom.emptyState = document.getElementById('fbEmptyState');
        dom.addFieldsPanel = document.getElementById('fbAddFieldsPanel');
        dom.optionsPanel = document.getElementById('fbOptionsPanel');
        dom.addFieldsTab = document.getElementById('fbAddFieldsTab');
        dom.optionsTab = document.getElementById('fbOptionsTab');
        dom.fieldCount = document.getElementById('fbFieldCount');
        dom.toastContainer = document.getElementById('fbToastContainer');
        dom.jsonModal = document.getElementById('fbJsonModal');
        dom.jsonOutput = document.getElementById('fbJsonOutput');
        dom.confirmOverlay = document.getElementById('fbConfirmOverlay');
        dom.previewBanner = document.getElementById('fbPreviewBanner');
        dom.previewForm = document.getElementById('fbPreviewForm');
        dom.undoBtn = document.getElementById('fbUndoBtn');
        dom.redoBtn = document.getElementById('fbRedoBtn');
        dom.previewBtn = document.getElementById('fbPreviewBtn');

        // Option inputs
        dom.optLabel = document.getElementById('fbOptLabel');
        dom.optPlaceholder = document.getElementById('fbOptPlaceholder');
        dom.optCssClass = document.getElementById('fbOptCssClass');
        dom.optRequired = document.getElementById('fbOptRequired');
        dom.optDefault = document.getElementById('fbOptDefault');
        dom.optMin = document.getElementById('fbOptMin');
        dom.optMax = document.getElementById('fbOptMax');
        dom.optionsList = document.getElementById('fbOptionsList');

        // Wrappers for conditional display
        dom.placeholderGroup = document.getElementById('fbPlaceholderGroup');
        dom.defaultGroup = document.getElementById('fbDefaultGroup');
        dom.minMaxGroup = document.getElementById('fbMinMaxGroup');
        dom.optionsGroup = document.getElementById('fbOptionsGroup');

        // Settings View
        dom.content = document.querySelector('.fb-content');
        dom.settingsPanel = document.getElementById('fbSettingsPanel');
        dom.editorCanvasColumn = dom.canvas ? dom.canvas.parentElement : null;
        dom.rightPanel = document.querySelector('.fb-right-panel');
    }

    /* ── Helpers ──────────────────────────────────────────── */
    function generateId() {
        return 'field_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    }

    function deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    /* ── Toast Notifications ─────────────────────────────── */
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `fb-toast fb-toast-${type}`;
        
        let iconHtml = '';
        if (type === 'success') {
            iconHtml = `<svg class="fb-toast-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
        } else if (type === 'danger') {
            iconHtml = `<svg class="fb-toast-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
        } else if (type === 'warning') {
            iconHtml = `<svg class="fb-toast-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
        }

        toast.innerHTML = `<span class="fb-toast-icon-wrapper">${iconHtml}</span><span class="fb-toast-message">${message}</span>`;
        dom.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fb-toast-exit');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    /* ── Undo / Redo ─────────────────────────────────────── */
    function saveState() {
        undoStack.push(deepClone(formFields));
        if (undoStack.length > 50) undoStack.shift();
        redoStack = [];
        updateUndoRedoButtons();
        saveToLocalStorage();
    }

    function undo() {
        if (undoStack.length === 0) return;
        redoStack.push(deepClone(formFields));
        formFields = undoStack.pop();
        renderCanvas();
        updateUndoRedoButtons();
        showToast('Undo', 'warning');
        saveToLocalStorage();
    }

    function redo() {
        if (redoStack.length === 0) return;
        undoStack.push(deepClone(formFields));
        formFields = redoStack.pop();
        renderCanvas();
        updateUndoRedoButtons();
        showToast('Redo', 'warning');
        saveToLocalStorage();
    }

    function updateUndoRedoButtons() {
        if (dom.undoBtn) dom.undoBtn.disabled = undoStack.length === 0;
        if (dom.redoBtn) dom.redoBtn.disabled = redoStack.length === 0;
    }

    /* ── LocalStorage Persistence ────────────────────────── */
    function saveToLocalStorage() {
        const data = {
            title: dom.formTitle ? dom.formTitle.value : '',
            fields: formFields,
            settings: formSettings,
        };
        try {
            localStorage.setItem('fb_form_state', JSON.stringify(data));
        } catch (e) { /* quota exceeded */ }
    }

    function loadFromLocalStorage() {
        try {
            const raw = localStorage.getItem('fb_form_state');
            if (!raw) return;
            const data = JSON.parse(raw);
            if (data.title && dom.formTitle) {
                dom.formTitle.value = data.title;
                updateCharCounter();
            }
            if (Array.isArray(data.fields)) {
                formFields = data.fields;
                renderCanvas();
            }
            if (data.settings) {
                formSettings = Object.assign({}, formSettings, data.settings);
                applySettingsToInputs();
            }
        } catch (e) { /* corrupt data, ignore */ }
    }

    /* ── Character Counter ───────────────────────────────── */
    function updateCharCounter() {
        const len = dom.formTitle.value.length;
        dom.titleCount.textContent = len;
        dom.titleCount.parentElement.classList.remove('fb-char-warning', 'fb-char-danger');
        if (len >= 190) dom.titleCount.parentElement.classList.add('fb-char-danger');
        else if (len >= 160) dom.titleCount.parentElement.classList.add('fb-char-warning');
    }

    /* ── Create New Field Object ─────────────────────────── */
    function createField(type) {
        return {
            id: generateId(),
            type: type,
            label: FIELD_LABELS[type] || type,
            placeholder: '',
            required: false,
            cssClass: '',
            defaultValue: '',
            minCharacters: '',
            maxCharacters: '',
            options: ['dropdown', 'radio', 'checkbox'].includes(type)
                ? ['Option 1', 'Option 2']
                : [],
            order: formFields.length,
        };
    }

    /* ── Render Canvas ───────────────────────────────────── */
    function renderCanvas() {
        dom.canvasFields.innerHTML = '';

        if (formFields.length === 0) {
            dom.emptyState.style.display = 'flex';
            dom.canvasFields.style.display = 'none';
        } else {
            dom.emptyState.style.display = 'none';
            dom.canvasFields.style.display = 'block';

            formFields.forEach((field, index) => {
                field.order = index;
                const card = buildFieldCard(field);
                dom.canvasFields.appendChild(card);
            });

            initCanvasSortable();
        }

        updateFieldCount();
    }

    function buildFieldCard(field) {
        const card = document.createElement('div');
        card.className = 'fb-field-card' + (field.id === selectedFieldId ? ' fb-field-selected' : '');
        card.dataset.id = field.id;

        card.innerHTML = `
            <div class="fb-field-card-header">
                <div class="fb-field-card-left">
                    <span class="fb-drag-handle fb-tooltip" data-tooltip="Drag to reorder">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="9" cy="5" r="1.5"/><circle cx="15" cy="5" r="1.5"/>
                            <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
                            <circle cx="9" cy="19" r="1.5"/><circle cx="15" cy="19" r="1.5"/>
                        </svg>
                    </span>
                    <span class="fb-field-type-badge">${FIELD_LABELS[field.type] || field.type}</span>
                </div>
                <div class="fb-field-card-actions">
                    <button type="button" class="fb-action-btn fb-action-edit fb-tooltip" data-tooltip="Edit Settings">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button type="button" class="fb-action-btn fb-action-duplicate fb-tooltip" data-tooltip="Duplicate Field">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                        </svg>
                    </button>
                    <button type="button" class="fb-action-btn fb-action-delete fb-tooltip" data-tooltip="Delete Field">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="fb-field-card-body">${getFieldPreviewHTML(field)}</div>
        `;

        // Event listeners
        card.querySelector('.fb-action-edit').addEventListener('click', () => editField(field.id));
        card.querySelector('.fb-action-duplicate').addEventListener('click', () => duplicateField(field.id));
        card.querySelector('.fb-action-delete').addEventListener('click', () => confirmDeleteField(field.id));

        return card;
    }

    /* ── Field Preview HTML (server-rendered templates are used for initial loads,
         but JS generates previews for dynamic updates) ── */
    function getFieldPreviewHTML(field) {
        const lbl = escapeHtml(field.label);
        const req = field.required ? '<span class="fb-required">*</span>' : '';
        const ph = escapeHtml(field.placeholder || '');
        const css = escapeHtml(field.cssClass || '');
        const def = escapeHtml(field.defaultValue || '');

        const labelHtml = `<label class="fb-field-label">${lbl} ${req}</label>`;

        switch (field.type) {
            case 'text':
                return `<div class="fb-field-preview">${labelHtml}
                    <input type="text" class="fb-input ${css}" placeholder="${ph || 'Enter text...'}" value="${def}" disabled>
                    ${getMinMaxHint(field)}</div>`;

            case 'textarea':
                return `<div class="fb-field-preview">${labelHtml}
                    <textarea class="fb-input fb-textarea ${css}" placeholder="${ph || 'Enter text...'}" disabled rows="3">${def}</textarea>
                    ${getMinMaxHint(field)}</div>`;

            case 'number':
                return `<div class="fb-field-preview">${labelHtml}
                    <input type="number" class="fb-input ${css}" placeholder="${ph || 'Enter number...'}" value="${def}" disabled></div>`;

            case 'email':
                return `<div class="fb-field-preview">${labelHtml}
                    <input type="email" class="fb-input ${css}" placeholder="${ph || 'Enter email...'}" value="${def}" disabled></div>`;

            case 'phone':
                return `<div class="fb-field-preview">${labelHtml}
                    <div class="fb-phone-wrapper"><span class="fb-phone-prefix">+1</span>
                    <input type="tel" class="fb-input fb-phone-input ${css}" placeholder="${ph || '(555) 000-0000'}" disabled></div></div>`;

            case 'dropdown':
                return `<div class="fb-field-preview">${labelHtml}
                    <select class="fb-input fb-select ${css}" disabled><option disabled selected>Select an option...</option></select>
                    <div class="fb-options-preview">${(field.options || []).map(o => `<span class="fb-option-tag">${escapeHtml(o)}</span>`).join('')}</div></div>`;

            case 'radio':
                return `<div class="fb-field-preview">${labelHtml}
                    <div class="fb-radio-group ${css}">${(field.options || []).map(o =>
                    `<label class="fb-radio-item"><input type="radio" disabled><span class="fb-radio-label">${escapeHtml(o)}</span></label>`).join('')}</div></div>`;

            case 'checkbox':
                return `<div class="fb-field-preview">${labelHtml}
                    <div class="fb-checkbox-group ${css}">${(field.options || []).map(o =>
                    `<label class="fb-checkbox-item"><input type="checkbox" disabled><span class="fb-checkbox-label">${escapeHtml(o)}</span></label>`).join('')}</div></div>`;

            case 'date':
                return `<div class="fb-field-preview">${labelHtml}
                    <div class="fb-date-wrapper"><input type="date" class="fb-input ${css}" disabled>
                    <span class="fb-date-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></span></div></div>`;

            case 'file':
                return `<div class="fb-field-preview">${labelHtml}
                    <div class="fb-file-upload ${css}"><div class="fb-file-dropzone">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    <span class="fb-file-text">Click or drag file to upload</span>
                    <span class="fb-file-hint">Max file size: 10MB</span></div></div></div>`;

            case 'title':
                return `<div class="fb-field-preview fb-title-preview"><h3 class="fb-title-text ${css}">${lbl}</h3></div>`;

            case 'description':
                return `<div class="fb-field-preview fb-description-preview"><p class="fb-description-text ${css}">${def || 'Add a description to provide additional context for your form.'}</p></div>`;

            case 'newline':
                return `<div class="fb-field-preview fb-newline-preview"><div class="fb-newline-indicator"><span class="fb-newline-line"></span><span class="fb-newline-label">Line Break</span><span class="fb-newline-line"></span></div></div>`;

            case 'pagebreak':
                return `<div class="fb-field-preview fb-pagebreak-preview"><div class="fb-pagebreak-indicator">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>
                    <span>Page Break</span></div></div>`;

            case 'hidden':
                return `<div class="fb-field-preview fb-hidden-preview"><div class="fb-hidden-indicator">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    <span class="fb-hidden-label">${lbl}</span><span class="fb-hidden-value">Value: ${def || '(empty)'}</span></div></div>`;

            case 'state':
                return `<div class="fb-field-preview">${labelHtml}
                    <select class="fb-input fb-select ${css}" disabled><option disabled selected>Select state...</option><option>Gujarat</option><option>Maharashtra</option><option>Rajasthan</option><option>Karnataka</option></select></div>`;

            case 'city':
                return `<div class="fb-field-preview">${labelHtml}
                    <select class="fb-input fb-select ${css}" disabled><option disabled selected>Select city...</option><option>Ahmedabad</option><option>Rajkot</option><option>Surat</option><option>Mumbai</option></select></div>`;

            case 'statecity':
                return `<div class="fb-field-preview">${labelHtml}
                    <div class="fb-statecity-row ${css}">
                    <div class="fb-statecity-col"><label class="fb-field-sublabel">State</label><select class="fb-input fb-select" disabled><option disabled selected>Select state...</option><option>Gujarat</option><option>Maharashtra</option></select></div>
                    <div class="fb-statecity-col"><label class="fb-field-sublabel">City</label><select class="fb-input fb-select" disabled><option disabled selected>Select city...</option><option>Ahmedabad</option><option>Mumbai</option></select></div>
                    </div></div>`;

            default:
                return `<div class="fb-field-preview">${labelHtml}<input type="text" class="fb-input" disabled></div>`;
        }
    }

    function getMinMaxHint(field) {
        const min = field.minCharacters;
        const max = field.maxCharacters;
        if (!min && !max) return '';
        let parts = [];
        if (min) parts.push('Min: ' + min);
        if (max) parts.push('Max: ' + max);
        return `<span class="fb-hint">${parts.join(' · ')}</span>`;
    }

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    /* ── Field Actions ───────────────────────────────────── */
    function editField(id) {
        selectedFieldId = id;
        const field = formFields.find(f => f.id === id);
        if (!field) return;

        // Switch to options tab
        showOptionsPanel();

        // Populate fields
        dom.optLabel.value = field.label || '';
        dom.optPlaceholder.value = field.placeholder || '';
        dom.optCssClass.value = field.cssClass || '';
        dom.optRequired.checked = !!field.required;
        dom.optDefault.value = field.defaultValue || '';
        dom.optMin.value = field.minCharacters || '';
        dom.optMax.value = field.maxCharacters || '';

        // Show/hide conditional sections
        const hasPlaceholder = ['text', 'textarea', 'number', 'email', 'phone'].includes(field.type);
        const hasMinMax = ['text', 'textarea'].includes(field.type);
        const hasDefault = ['text', 'number', 'email', 'hidden', 'description'].includes(field.type);
        const hasOptions = ['dropdown', 'radio', 'checkbox'].includes(field.type);

        dom.placeholderGroup.style.display = hasPlaceholder ? 'block' : 'none';
        dom.minMaxGroup.style.display = hasMinMax ? 'block' : 'none';
        dom.defaultGroup.style.display = hasDefault ? 'block' : 'none';
        dom.optionsGroup.style.display = hasOptions ? 'block' : 'none';

        if (hasOptions) renderOptionsList(field);

        // Highlight selected card
        document.querySelectorAll('.fb-field-card').forEach(c => c.classList.remove('fb-field-selected'));
        const card = document.querySelector(`.fb-field-card[data-id="${id}"]`);
        if (card) card.classList.add('fb-field-selected');
    }

    function duplicateField(id) {
        const index = formFields.findIndex(f => f.id === id);
        if (index === -1) return;

        saveState();
        const copy = deepClone(formFields[index]);
        copy.id = generateId();
        copy.label = copy.label + ' (Copy)';
        formFields.splice(index + 1, 0, copy);
        renderCanvas();
        showToast('Field duplicated');
    }

    function confirmDeleteField(id) {
        const field = formFields.find(f => f.id === id);
        if (!field) return;

        document.getElementById('fbConfirmFieldName').textContent = field.label;
        dom.confirmOverlay.classList.add('fb-confirm-active');

        // Store the ID for confirm handler
        dom.confirmOverlay.dataset.deleteId = id;
    }

    function deleteField(id) {
        saveState();
        formFields = formFields.filter(f => f.id !== id);

        if (selectedFieldId === id) {
            selectedFieldId = null;
            showAddFieldsPanel();
        }

        renderCanvas();
        showToast('Field removed', 'danger');
    }

    /* ── Option Manager ──────────────────────────────────── */
    function renderOptionsList(field) {
        dom.optionsList.innerHTML = '';
        (field.options || []).forEach((opt, index) => {
            const row = document.createElement('div');
            row.className = 'fb-option-row';
            row.innerHTML = `
                <input type="text" class="fb-option-input" value="${escapeHtml(opt)}" data-index="${index}">
                <button type="button" class="fb-option-remove-btn" data-index="${index}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            `;

            const input = row.querySelector('input');
            input.addEventListener('input', function () {
                updateOption(index, this.value);
            });

            row.querySelector('.fb-option-remove-btn').addEventListener('click', function () {
                removeOption(index);
            });

            dom.optionsList.appendChild(row);
        });
    }

    function updateOption(index, value) {
        const field = formFields.find(f => f.id === selectedFieldId);
        if (!field) return;
        field.options[index] = value;
        renderCanvas();
        saveToLocalStorage();
    }

    function addOption() {
        const field = formFields.find(f => f.id === selectedFieldId);
        if (!field) return;
        saveState();
        field.options.push('New Option');
        renderOptionsList(field);
        renderCanvas();
    }

    function removeOption(index) {
        const field = formFields.find(f => f.id === selectedFieldId);
        if (!field || field.options.length <= 1) return;
        saveState();
        field.options.splice(index, 1);
        renderOptionsList(field);
        renderCanvas();
    }

    /* ── Tab Switching ───────────────────────────────────── */
    function showAddFieldsPanel() {
        dom.addFieldsPanel.style.display = 'grid';
        dom.optionsPanel.style.display = 'none';
        dom.addFieldsTab.classList.add('fb-right-tab-active');
        dom.optionsTab.classList.remove('fb-right-tab-active');
    }

    function showOptionsPanel() {
        dom.addFieldsPanel.style.display = 'none';
        dom.optionsPanel.style.display = 'block';
        dom.addFieldsTab.classList.remove('fb-right-tab-active');
        dom.optionsTab.classList.add('fb-right-tab-active');
    }

    /* ── Update Field Count ──────────────────────────────── */
    function updateFieldCount() {
        if (dom.fieldCount) {
            dom.fieldCount.textContent = formFields.length + ' field' + (formFields.length !== 1 ? 's' : '');
        }
    }

    /* ── Live Option Updates ─────────────────────────────── */
    function onOptionInputChange() {
        const field = formFields.find(f => f.id === selectedFieldId);
        if (!field) return;

        field.label = dom.optLabel.value;
        field.placeholder = dom.optPlaceholder.value;
        field.cssClass = dom.optCssClass.value;
        field.required = dom.optRequired.checked;
        field.defaultValue = dom.optDefault.value;
        field.minCharacters = dom.optMin.value;
        field.maxCharacters = dom.optMax.value;

        renderCanvas();
        saveToLocalStorage();
    }

    /* ── Drag & Drop from Palette ────────────────────────── */
    let draggedFieldType = null;

    function initPaletteDrag() {
        document.querySelectorAll('.fb-palette-tile').forEach(tile => {
            tile.addEventListener('dragstart', function (e) {
                draggedFieldType = this.dataset.type;
                e.dataTransfer.effectAllowed = 'copy';
                this.style.opacity = '0.5';
            });
            tile.addEventListener('dragend', function () {
                draggedFieldType = null;
                this.style.opacity = '1';
            });
        });

        dom.canvas.addEventListener('dragover', function (e) {
            if (!draggedFieldType) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            dom.canvas.classList.add('fb-drag-over');
        });

        dom.canvas.addEventListener('dragleave', function (e) {
            // Only remove if actually leaving the canvas
            if (!dom.canvas.contains(e.relatedTarget)) {
                dom.canvas.classList.remove('fb-drag-over');
            }
        });

        dom.canvas.addEventListener('drop', function (e) {
            e.preventDefault();
            dom.canvas.classList.remove('fb-drag-over');

            if (!draggedFieldType) return;

            saveState();
            const newField = createField(draggedFieldType);
            formFields.push(newField);
            renderCanvas();
            draggedFieldType = null;
            showToast(FIELD_LABELS[newField.type] + ' added');
        });
    }

    /* ── SortableJS for Canvas Reorder ───────────────────── */
    let canvasSortable = null;

    function initCanvasSortable() {
        if (canvasSortable) canvasSortable.destroy();
        if (typeof Sortable === 'undefined') return;

        canvasSortable = Sortable.create(dom.canvasFields, {
            handle: '.fb-drag-handle',
            animation: 200,
            ghostClass: 'sortable-ghost',
            chosenClass: 'sortable-chosen',
            dragClass: 'sortable-drag',
            onEnd: function (evt) {
                if (evt.oldIndex === evt.newIndex) return;
                saveState();
                const movedItem = formFields.splice(evt.oldIndex, 1)[0];
                formFields.splice(evt.newIndex, 0, movedItem);
                formFields.forEach((f, i) => f.order = i);
                renderCanvas();
                showToast('Field reordered', 'warning');
            }
        });
    }

    /* ── Preview Mode ────────────────────────────────────── */
    function togglePreview() {
        isPreviewMode = !isPreviewMode;

        if (isPreviewMode) {
            renderPreviewForm();
            dom.previewBanner.classList.add('fb-preview-active');
            dom.previewForm.classList.add('fb-preview-active');
            dom.canvas.style.display = 'none';
            dom.previewBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';
        } else {
            dom.previewBanner.classList.remove('fb-preview-active');
            dom.previewForm.classList.remove('fb-preview-active');
            dom.canvas.style.display = '';
            dom.previewBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
        }
    }

    function renderPreviewForm() {
        let html = `<h2 style="margin-bottom:24px;font-weight:700;color:#1e293b;">${escapeHtml(dom.formTitle.value || 'Untitled Form')}</h2>`;

        formFields.forEach(field => {
            const lbl = escapeHtml(field.label);
            const req = field.required ? ' <span style="color:#ef4444;">*</span>' : '';
            const ph = escapeHtml(field.placeholder || '');

            switch (field.type) {
                case 'text':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><input type="text" placeholder="${ph}"></div>`;
                    break;
                case 'textarea':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><textarea placeholder="${ph}" rows="3"></textarea></div>`;
                    break;
                case 'number':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><input type="number" placeholder="${ph}"></div>`;
                    break;
                case 'email':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><input type="email" placeholder="${ph}"></div>`;
                    break;
                case 'phone':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><input type="tel" placeholder="${ph || '(555) 000-0000'}"></div>`;
                    break;
                case 'dropdown':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><select><option value="">Select...</option>${(field.options || []).map(o => `<option>${escapeHtml(o)}</option>`).join('')}</select></div>`;
                    break;
                case 'radio':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><div>${(field.options || []).map(o => `<label style="display:flex;align-items:center;gap:8px;margin:4px 0;"><input type="radio" name="radio_${field.id}" style="width:auto;">${escapeHtml(o)}</label>`).join('')}</div></div>`;
                    break;
                case 'checkbox':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><div>${(field.options || []).map(o => `<label style="display:flex;align-items:center;gap:8px;margin:4px 0;"><input type="checkbox" style="width:auto;">${escapeHtml(o)}</label>`).join('')}</div></div>`;
                    break;
                case 'date':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><input type="date"></div>`;
                    break;
                case 'file':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><input type="file"></div>`;
                    break;
                case 'title':
                    html += `<h3 style="font-size:20px;font-weight:700;margin:16px 0 8px;">${lbl}</h3>`;
                    break;
                case 'description':
                    html += `<p style="color:#64748b;margin-bottom:16px;">${escapeHtml(field.defaultValue || 'Description')}</p>`;
                    break;
                case 'newline':
                    html += `<br>`;
                    break;
                case 'pagebreak':
                    html += `<hr style="border:none;border-top:2px dashed #e2e8f0;margin:24px 0;">`;
                    break;
                case 'hidden':
                    break;
                case 'state':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><select><option value="">Select state...</option><option>Gujarat</option><option>Maharashtra</option><option>Rajasthan</option><option>Karnataka</option><option>Tamil Nadu</option></select></div>`;
                    break;
                case 'city':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><select><option value="">Select city...</option><option>Ahmedabad</option><option>Rajkot</option><option>Surat</option><option>Mumbai</option><option>Pune</option></select></div>`;
                    break;
                case 'statecity':
                    html += `<div class="fb-preview-field"><label>${lbl}${req}</label><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;"><div><label style="font-size:12px;">State</label><select><option>Select...</option><option>Gujarat</option><option>Maharashtra</option></select></div><div><label style="font-size:12px;">City</label><select><option>Select...</option><option>Ahmedabad</option><option>Mumbai</option></select></div></div></div>`;
                    break;
            }
        });

        dom.previewForm.innerHTML = html;
    }

    /* ── Generate JSON ───────────────────────────────────── */
    function generateJSON() {
        const schema = {
            formTitle: dom.formTitle.value || 'Untitled Form',
            submissionUrl: window.location.origin + '/forms/submit',
            totalFields: formFields.length,
            settings: formSettings,
            fields: formFields.map((f, i) => ({
                id: f.id,
                type: f.type,
                label: f.label,
                placeholder: f.placeholder,
                required: f.required,
                cssClass: f.cssClass,
                defaultValue: f.defaultValue,
                minCharacters: f.minCharacters,
                maxCharacters: f.maxCharacters,
                options: f.options,
                order: i,
            }))
        };

        const json = JSON.stringify(schema, null, 2);
        console.log('Form Builder JSON Schema:', schema);

        dom.jsonOutput.textContent = json;
        dom.jsonModal.classList.add('fb-modal-active');
    }

    /* ── Copy JSON ───────────────────────────────────────── */
    function copyJSON() {
        const text = dom.jsonOutput.textContent;
        navigator.clipboard.writeText(text).then(() => {
            showToast('Copied to clipboard', 'success');
        }).catch(() => {
            showToast('Failed to copy', 'danger');
        });
    }

    /* ── Initialize ──────────────────────────────────────── */
    function init() {
        cacheDom();

        // Title counter
        dom.formTitle.addEventListener('input', function () {
            updateCharCounter();
            formSettings.name = this.value;
            const settingsNameEl = document.getElementById('settingsFormName');
            if (settingsNameEl) settingsNameEl.value = this.value;
            saveToLocalStorage();
        });

        // Settings Panel inputs change listeners
        const settingsInputs = [
            'settingsFormName', 'settingsCssClass', 'settingsFormDesc', 
            'settingsNotifyEmail', 'settingsNotifySubject', 'settingsAutoresponder',
            'settingsConfirmType', 'settingsRedirectUrl', 'settingsConfirmMessage',
            'settingsMaxSubmissions', 'settingsExpiryDate', 'settingsRequireLogin'
        ];
        
        settingsInputs.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            
            const eventType = (el.type === 'checkbox' || el.tagName === 'SELECT') ? 'change' : 'input';
            
            el.addEventListener(eventType, function() {
                saveState();
                
                let val;
                if (el.type === 'checkbox') {
                    val = el.checked;
                } else {
                    val = el.value;
                }
                
                const prop = id.replace('settings', '').replace(/^\w/, c => c.toLowerCase());
                formSettings[prop] = val;
                
                if (id === 'settingsConfirmType') {
                    const redirectUrlGroup = document.getElementById('settingsRedirectUrlGroup');
                    const confirmMessageGroup = document.getElementById('settingsConfirmMessageGroup');
                    if (val === 'redirect') {
                        if (redirectUrlGroup) redirectUrlGroup.style.display = 'block';
                        if (confirmMessageGroup) confirmMessageGroup.style.display = 'none';
                    } else {
                        if (redirectUrlGroup) redirectUrlGroup.style.display = 'none';
                        if (confirmMessageGroup) confirmMessageGroup.style.display = 'block';
                    }
                }
                
                if (id === 'settingsFormName' && dom.formTitle) {
                    dom.formTitle.value = val;
                    updateCharCounter();
                }
                
                saveToLocalStorage();
            });
        });

        // Tab switching
        dom.addFieldsTab.addEventListener('click', showAddFieldsPanel);
        dom.optionsTab.addEventListener('click', function () {
            if (selectedFieldId) {
                showOptionsPanel();
            } else {
                showToast('Select a field first', 'warning');
            }
        });

        // Live option updates
        [dom.optLabel, dom.optPlaceholder, dom.optCssClass, dom.optDefault, dom.optMin, dom.optMax]
            .forEach(input => {
                if (input) input.addEventListener('input', onOptionInputChange);
            });
        if (dom.optRequired) dom.optRequired.addEventListener('change', onOptionInputChange);

        // Palette drag
        initPaletteDrag();

        // Add Option button
        document.getElementById('fbAddOptionBtn').addEventListener('click', addOption);

        // Remove element button
        document.getElementById('fbRemoveElementBtn').addEventListener('click', function () {
            if (selectedFieldId) confirmDeleteField(selectedFieldId);
        });

        // Confirm delete
        document.getElementById('fbConfirmDeleteBtn').addEventListener('click', function () {
            const id = dom.confirmOverlay.dataset.deleteId;
            if (id) deleteField(id);
            dom.confirmOverlay.classList.remove('fb-confirm-active');
        });
        document.getElementById('fbConfirmCancelBtn').addEventListener('click', function () {
            dom.confirmOverlay.classList.remove('fb-confirm-active');
        });

        // Footer buttons
        document.getElementById('fbNextBtn').addEventListener('click', generateJSON);
        document.getElementById('fbCancelBtn').addEventListener('click', function () {
            if (formFields.length === 0) return;
            if (confirm('Are you sure you want to clear the entire form?')) {
                saveState();
                formFields = [];
                selectedFieldId = null;
                dom.formTitle.value = '';
                updateCharCounter();
                showAddFieldsPanel();
                renderCanvas();
                showToast('Form cleared', 'danger');
            }
        });

        // Modal close
        document.getElementById('fbJsonModalClose').addEventListener('click', function () {
            dom.jsonModal.classList.remove('fb-modal-active');
        });
        document.getElementById('fbJsonModalCloseBtn').addEventListener('click', function () {
            dom.jsonModal.classList.remove('fb-modal-active');
        });
        dom.jsonModal.addEventListener('click', function (e) {
            if (e.target === dom.jsonModal) dom.jsonModal.classList.remove('fb-modal-active');
        });

        // Copy JSON
        document.getElementById('fbCopyJsonBtn').addEventListener('click', copyJSON);

        // Toolbar
        dom.undoBtn.addEventListener('click', undo);
        dom.redoBtn.addEventListener('click', redo);
        dom.previewBtn.addEventListener('click', togglePreview);

        // Keyboard shortcuts
        document.addEventListener('keydown', function (e) {
            if (e.ctrlKey && e.key === 'z') { e.preventDefault(); undo(); }
            if (e.ctrlKey && e.key === 'y') { e.preventDefault(); redo(); }
        });

        // Main tabs (Form Editor / Settings)
        document.querySelectorAll('.fb-tab').forEach(tab => {
            tab.addEventListener('click', function () {
                document.querySelectorAll('.fb-tab').forEach(t => t.classList.remove('fb-tab-active'));
                this.classList.add('fb-tab-active');

                const targetTab = this.dataset.tab;
                if (targetTab === 'settings') {
                    if (isPreviewMode) {
                        togglePreview();
                    }
                    if (dom.content) dom.content.classList.add('fb-settings-active');
                    if (dom.settingsPanel) dom.settingsPanel.classList.add('fb-settings-visible');
                    if (dom.editorCanvasColumn) dom.editorCanvasColumn.style.display = 'none';
                    if (dom.rightPanel) dom.rightPanel.style.display = 'none';
                } else {
                    if (dom.content) dom.content.classList.remove('fb-settings-active');
                    if (dom.settingsPanel) dom.settingsPanel.classList.remove('fb-settings-visible');
                    if (dom.editorCanvasColumn) dom.editorCanvasColumn.style.display = '';
                    if (dom.rightPanel) dom.rightPanel.style.display = '';
                    renderCanvas();
                }
            });
        });

        // Load from localStorage
        loadFromLocalStorage();
        updateUndoRedoButtons();

        // Initial render if no saved state
        if (formFields.length === 0) {
            renderCanvas();
        }
    }

    // Boot
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
