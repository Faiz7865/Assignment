@extends('layouts.admin')

@section('content')
<div class="fb-wrapper">

    {{-- ═══ Preview Mode Banner ═══ --}}
    <div id="fbPreviewBanner" class="fb-preview-banner">
        🔍 Preview Mode — You are viewing how the form will appear to users
    </div>

    {{-- ═══ Header ═══ --}}
    <header class="fb-header">
        <div class="fb-header-inner">

            {{-- Title Input --}}
            <div class="fb-title-row">
                <div class="fb-title-input-wrapper">
                    <input
                        type="text"
                        id="fbFormTitle"
                        class="fb-title-input"
                        maxlength="200"
                        placeholder="Untitled Form"
                        autocomplete="off"
                    >
                    <div class="fb-title-meta">
                        <span class="fb-char-counter">
                            <span id="fbTitleCount">0</span>/200 characters
                        </span>
                        <span class="fb-submission-url">
                            Submission URL: <a href="javascript:void(0)">{{ url('/forms/submit') }}</a>
                        </span>
                    </div>
                </div>
            </div>

            {{-- Tab Navigation --}}
            <nav class="fb-tabs">
                <button type="button" class="fb-tab fb-tab-active" data-tab="editor">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:4px;">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    Form Editor
                </button>
                <button type="button" class="fb-tab" data-tab="settings">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:4px;">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
                    </svg>
                    Settings
                </button>
            </nav>
        </div>
    </header>

    {{-- ═══ Main Content Grid ═══ --}}
    <main class="fb-content">

        {{-- ─── Left: Canvas ─── --}}
        <div>
            {{-- Toolbar --}}
            <div class="fb-toolbar">
                <div class="fb-toolbar-left">
                    <button type="button" id="fbUndoBtn" class="fb-toolbar-btn fb-tooltip" data-tooltip="Undo (Ctrl+Z)" disabled>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="1 4 1 10 7 10"/>
                            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
                        </svg>
                    </button>
                    <button type="button" id="fbRedoBtn" class="fb-toolbar-btn fb-tooltip" data-tooltip="Redo (Ctrl+Y)" disabled>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="23 4 23 10 17 10"/>
                            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                        </svg>
                    </button>
                    <span class="fb-toolbar-divider"></span>
                    <button type="button" id="fbPreviewBtn" class="fb-toolbar-btn fb-tooltip" data-tooltip="Preview Form">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                    </button>
                </div>
                <div class="fb-toolbar-right">
                    <span id="fbFieldCount" class="fb-field-count">0 fields</span>
                </div>
            </div>

            {{-- Canvas Drop Area --}}
            <div id="fbCanvas" class="fb-canvas">
                <div id="fbEmptyState" class="fb-canvas-empty">
                    <div class="fb-canvas-empty-icon">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <polyline points="17 1 21 5 17 9"/>
                            <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                            <polyline points="7 23 3 19 7 15"/>
                            <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                        </svg>
                    </div>
                    <h4>Build Your Form</h4>
                    <p>Drag elements from the right panel to build your form →</p>
                </div>
                <div id="fbCanvasFields" style="display:none;"></div>
            </div>

            {{-- Preview Form (hidden by default) --}}
            <div id="fbPreviewForm" class="fb-preview-form"></div>
        </div>

        {{-- ─── Right: Panel ─── --}}
        <aside class="fb-right-panel">
            <div class="fb-right-header">
                <div class="fb-right-tabs">
                    <button type="button" id="fbAddFieldsTab" class="fb-right-tab fb-right-tab-active">
                        Add Fields
                    </button>
                    <button type="button" id="fbOptionsTab" class="fb-right-tab">
                        Field Options
                    </button>
                </div>
            </div>

            <div class="fb-right-body">

                {{-- ─── Add Fields Panel ─── --}}
                <div id="fbAddFieldsPanel" class="fb-palette-grid">

                    <div class="fb-palette-section">Input Fields</div>

                    <div class="fb-palette-tile" draggable="true" data-type="text">
                        <span class="fb-palette-tile-icon fb-icon-input">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Text Input</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="textarea">
                        <span class="fb-palette-tile-icon fb-icon-text">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Text Area</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="number">
                        <span class="fb-palette-tile-icon fb-icon-number">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Number</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="email">
                        <span class="fb-palette-tile-icon fb-icon-email">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Email</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="phone">
                        <span class="fb-palette-tile-icon fb-icon-phone">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Phone</span>
                    </div>

                    <div class="fb-palette-section">Choice Fields</div>

                    <div class="fb-palette-tile" draggable="true" data-type="dropdown">
                        <span class="fb-palette-tile-icon fb-icon-dropdown">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Dropdown</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="radio">
                        <span class="fb-palette-tile-icon fb-icon-radio">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4" fill="currentColor"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Radio</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="checkbox">
                        <span class="fb-palette-tile-icon fb-icon-checkbox">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Checkboxes</span>
                    </div>

                    <div class="fb-palette-section">Other Fields</div>

                    <div class="fb-palette-tile" draggable="true" data-type="date">
                        <span class="fb-palette-tile-icon fb-icon-date">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Date Picker</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="file">
                        <span class="fb-palette-tile-icon fb-icon-file">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">File Upload</span>
                    </div>

                    <div class="fb-palette-section">Layout Elements</div>

                    <div class="fb-palette-tile" draggable="true" data-type="title">
                        <span class="fb-palette-tile-icon fb-icon-title">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3v18"/><path d="M18 3v18"/><path d="M6 12h12"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Title</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="description">
                        <span class="fb-palette-tile-icon fb-icon-desc">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Description</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="newline">
                        <span class="fb-palette-tile-icon fb-icon-misc">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 18L21 14L17 10"/><path d="M3 6h18"/><path d="M3 14h18"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">New Line</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="pagebreak">
                        <span class="fb-palette-tile-icon fb-icon-misc">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Page Break</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="hidden">
                        <span class="fb-palette-tile-icon fb-icon-misc">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">Hidden</span>
                    </div>

                    <div class="fb-palette-section">Location Fields</div>

                    <div class="fb-palette-tile" draggable="true" data-type="state">
                        <span class="fb-palette-tile-icon fb-icon-location">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">State</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="city">
                        <span class="fb-palette-tile-icon fb-icon-location">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">City</span>
                    </div>

                    <div class="fb-palette-tile" draggable="true" data-type="statecity">
                        <span class="fb-palette-tile-icon fb-icon-location">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        </span>
                        <span class="fb-palette-tile-name">State & City</span>
                    </div>
                </div>

                {{-- ─── Field Options Panel ─── --}}
                <div id="fbOptionsPanel" class="fb-options-panel">

                    <div class="fb-option-group">
                        <label class="fb-option-label" for="fbOptLabel">Label</label>
                        <input type="text" id="fbOptLabel" class="fb-option-input" placeholder="Field label">
                    </div>

                    <div id="fbPlaceholderGroup" class="fb-option-group" style="display:none;">
                        <label class="fb-option-label" for="fbOptPlaceholder">Placeholder</label>
                        <input type="text" id="fbOptPlaceholder" class="fb-option-input" placeholder="Placeholder text">
                    </div>

                    <div class="fb-toggle-row">
                        <span class="fb-toggle-label">Required</span>
                        <label class="fb-toggle">
                            <input type="checkbox" id="fbOptRequired">
                            <span class="fb-toggle-slider"></span>
                        </label>
                    </div>

                    <div class="fb-option-group">
                        <label class="fb-option-label" for="fbOptCssClass">CSS Class</label>
                        <input type="text" id="fbOptCssClass" class="fb-option-input" placeholder="custom-class">
                    </div>

                    <div id="fbDefaultGroup" class="fb-option-group" style="display:none;">
                        <label class="fb-option-label" for="fbOptDefault">Default Value</label>
                        <input type="text" id="fbOptDefault" class="fb-option-input" placeholder="Default value">
                    </div>

                    <div id="fbMinMaxGroup" style="display:none;">
                        <div class="fb-option-group">
                            <label class="fb-option-label" for="fbOptMin">Min Characters</label>
                            <input type="number" id="fbOptMin" class="fb-option-input" placeholder="0" min="0">
                        </div>
                        <div class="fb-option-group">
                            <label class="fb-option-label" for="fbOptMax">Max Characters</label>
                            <input type="number" id="fbOptMax" class="fb-option-input" placeholder="0" min="0">
                        </div>
                    </div>

                    <div id="fbOptionsGroup" class="fb-option-manager" style="display:none;">
                        <label class="fb-option-label">Options</label>
                        <div id="fbOptionsList"></div>
                        <button type="button" id="fbAddOptionBtn" class="fb-add-option-btn">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                            </svg>
                            Add Option
                        </button>
                    </div>

                    <button type="button" id="fbRemoveElementBtn" class="fb-remove-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                        </svg>
                        Remove Element
                    </button>
                </div>
            </div>
        </aside>

        {{-- ─── Settings Panel ─── --}}
        <div class="fb-settings-panel" id="fbSettingsPanel">
            <!-- Card 1: General Settings -->
            <div class="fb-settings-card">
                <div class="fb-settings-card-header">
                    <div class="fb-settings-card-icon fb-sicon-general">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="3"/>
                            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
                        </svg>
                    </div>
                    <div>
                        <h4 class="fb-settings-card-title">General Settings</h4>
                        <p class="fb-settings-card-desc">Configure your form name, description, and custom styling rules.</p>
                    </div>
                </div>
                <div class="fb-settings-card-body">
                    <div class="fb-settings-row">
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsFormName">Form Name</label>
                            <input type="text" id="settingsFormName" class="fb-settings-input" placeholder="Enter form name">
                        </div>
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsCssClass">Custom CSS Class</label>
                            <input type="text" id="settingsCssClass" class="fb-settings-input" placeholder="e.g. contact-form, newsletter">
                        </div>
                    </div>
                    <div class="fb-settings-row fb-settings-full">
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsFormDesc">Form Description</label>
                            <textarea id="settingsFormDesc" class="fb-settings-input fb-settings-textarea" placeholder="Describe the purpose of this form..."></textarea>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Card 2: Notifications -->
            <div class="fb-settings-card">
                <div class="fb-settings-card-header">
                    <div class="fb-settings-card-icon fb-sicon-notify">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                            <polyline points="22,6 12,13 2,6"/>
                        </svg>
                    </div>
                    <div>
                        <h4 class="fb-settings-card-title">Notification Settings</h4>
                        <p class="fb-settings-card-desc">Set up who receives submission alerts and what they look like.</p>
                    </div>
                </div>
                <div class="fb-settings-card-body">
                    <div class="fb-settings-row">
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsNotifyEmail">Notification Email</label>
                            <input type="email" id="settingsNotifyEmail" class="fb-settings-input" placeholder="admin@example.com">
                        </div>
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsNotifySubject">Email Subject Line</label>
                            <input type="text" id="settingsNotifySubject" class="fb-settings-input" placeholder="New submission received">
                        </div>
                    </div>
                    <div class="fb-settings-toggle-row">
                        <div class="fb-settings-toggle-info">
                            <h5 class="fb-settings-toggle-title">Enable Autoresponder</h5>
                            <p class="fb-settings-toggle-desc">Automatically send a confirmation receipt email to the user upon submission.</p>
                        </div>
                        <label class="fb-toggle">
                            <input type="checkbox" id="settingsAutoresponder">
                            <span class="fb-toggle-slider"></span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Card 3: Confirmations -->
            <div class="fb-settings-card">
                <div class="fb-settings-card-header">
                    <div class="fb-settings-card-icon fb-sicon-confirm">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                    </div>
                    <div>
                        <h4 class="fb-settings-card-title">Confirmation Settings</h4>
                        <p class="fb-settings-card-desc">Decide what happens when a visitor completes and submits your form.</p>
                    </div>
                </div>
                <div class="fb-settings-card-body">
                    <div class="fb-settings-row">
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsConfirmType">Confirmation Action</label>
                            <select id="settingsConfirmType" class="fb-settings-input fb-select">
                                <option value="message">Show Message</option>
                                <option value="redirect">Redirect to URL</option>
                            </select>
                        </div>
                        <div class="fb-settings-field" id="settingsRedirectUrlGroup" style="display:none;">
                            <label class="fb-settings-label" for="settingsRedirectUrl">Redirect URL</label>
                            <input type="url" id="settingsRedirectUrl" class="fb-settings-input" placeholder="https://example.com/thank-you">
                        </div>
                    </div>
                    <div class="fb-settings-row fb-settings-full" id="settingsConfirmMessageGroup">
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsConfirmMessage">Success Message</label>
                            <textarea id="settingsConfirmMessage" class="fb-settings-input fb-settings-textarea" placeholder="Thank you for your submission! We will get back to you shortly."></textarea>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Card 4: Access Control & Limits -->
            <div class="fb-settings-card">
                <div class="fb-settings-card-header">
                    <div class="fb-settings-card-icon fb-sicon-limits">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                    </div>
                    <div>
                        <h4 class="fb-settings-card-title">Access & Limits</h4>
                        <p class="fb-settings-card-desc">Control entry rules, date ranges, and form submission thresholds.</p>
                    </div>
                </div>
                <div class="fb-settings-card-body">
                    <div class="fb-settings-row">
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsMaxSubmissions">Submission Limit</label>
                            <input type="number" id="settingsMaxSubmissions" class="fb-settings-input" placeholder="Unlimited" min="1">
                        </div>
                        <div class="fb-settings-field">
                            <label class="fb-settings-label" for="settingsExpiryDate">Expiry Date</label>
                            <input type="date" id="settingsExpiryDate" class="fb-settings-input">
                        </div>
                    </div>
                    <div class="fb-settings-toggle-row">
                        <div class="fb-settings-toggle-info">
                            <h5 class="fb-settings-toggle-title">Login Required</h5>
                            <p class="fb-settings-toggle-desc">Require users to be authenticated to view and submit the form.</p>
                        </div>
                        <label class="fb-toggle">
                            <input type="checkbox" id="settingsRequireLogin">
                            <span class="fb-toggle-slider"></span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    </main>

    {{-- ═══ Footer ═══ --}}
    <div class="fb-footer">
        <div class="fb-footer-left">
            <button type="button" id="fbCancelBtn" class="fb-btn fb-btn-outline">
                Cancel
            </button>
        </div>
        <div class="fb-footer-right">
            <button type="button" id="fbNextBtn" class="fb-btn fb-btn-primary">
                Next
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                </svg>
            </button>
        </div>
    </div>
</div>

{{-- ═══ JSON Preview Modal ═══ --}}
<div id="fbJsonModal" class="fb-modal-overlay">
    <div class="fb-modal">
        <div class="fb-modal-header">
            <h3 class="fb-modal-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-3px;margin-right:6px;color:#6366f1;">
                    <polyline points="16 18 22 12 16 6"/>
                    <polyline points="8 6 2 12 8 18"/>
                </svg>
                Form JSON Schema
            </h3>
            <button type="button" id="fbJsonModalClose" class="fb-modal-close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>
        <div class="fb-modal-body">
            <pre id="fbJsonOutput" class="fb-json-output"></pre>
        </div>
        <div class="fb-modal-footer">
            <button type="button" id="fbCopyJsonBtn" class="fb-btn fb-btn-outline">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2"/>
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                </svg>
                Copy
            </button>
            <button type="button" id="fbJsonModalCloseBtn" class="fb-btn fb-btn-primary">Done</button>
        </div>
    </div>
</div>

{{-- ═══ Delete Confirmation Modal ═══ --}}
<div id="fbConfirmOverlay" class="fb-confirm-overlay">
    <div class="fb-confirm-box">
        <div class="fb-confirm-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
            </svg>
        </div>
        <h4 class="fb-confirm-title">Delete Field</h4>
        <p class="fb-confirm-text">
            Are you sure you want to remove <strong id="fbConfirmFieldName"></strong>? This action cannot be undone.
        </p>
        <div class="fb-confirm-actions">
            <button type="button" id="fbConfirmCancelBtn" class="fb-confirm-cancel">Cancel</button>
            <button type="button" id="fbConfirmDeleteBtn" class="fb-confirm-delete">Delete</button>
        </div>
    </div>
</div>

{{-- ═══ Toast Container ═══ --}}
<div id="fbToastContainer" class="fb-toast-container"></div>

{{-- ═══ Scripts ═══ --}}
<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.6/Sortable.min.js"></script>
<script src="{{ asset('js/form-builder.js') }}"></script>
@endsection