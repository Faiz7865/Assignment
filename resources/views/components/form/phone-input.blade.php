@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Phone Input' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <div class="fb-phone-wrapper">
        <span class="fb-phone-prefix">+1</span>
        <input
            type="tel"
            class="fb-input fb-phone-input {{ $field['cssClass'] ?? '' }}"
            placeholder="{{ $field['placeholder'] ?? '(555) 000-0000' }}"
            disabled
        >
    </div>
</div>
