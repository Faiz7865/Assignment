@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Text Input' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <input
        type="text"
        class="fb-input {{ $field['cssClass'] ?? '' }}"
        placeholder="{{ $field['placeholder'] ?? 'Enter text...' }}"
        value="{{ $field['defaultValue'] ?? '' }}"
        disabled
    >
    @if(($field['minCharacters'] ?? '') || ($field['maxCharacters'] ?? ''))
        <span class="fb-hint">
            @if($field['minCharacters'] ?? '')Min: {{ $field['minCharacters'] }}@endif
            @if(($field['minCharacters'] ?? '') && ($field['maxCharacters'] ?? '')) · @endif
            @if($field['maxCharacters'] ?? '')Max: {{ $field['maxCharacters'] }}@endif
        </span>
    @endif
</div>
