@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Email Input' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <input
        type="email"
        class="fb-input {{ $field['cssClass'] ?? '' }}"
        placeholder="{{ $field['placeholder'] ?? 'Enter email address...' }}"
        value="{{ $field['defaultValue'] ?? '' }}"
        disabled
    >
</div>
