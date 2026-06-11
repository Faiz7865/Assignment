@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Number Input' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <input
        type="number"
        class="fb-input {{ $field['cssClass'] ?? '' }}"
        placeholder="{{ $field['placeholder'] ?? 'Enter number...' }}"
        value="{{ $field['defaultValue'] ?? '' }}"
        disabled
    >
</div>
