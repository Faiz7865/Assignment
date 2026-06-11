@props(['field'])

<div class="fb-field-preview">
    <label class="fb-field-label">
        {{ $field['label'] ?? 'Text Area' }}
        @if($field['required'] ?? false)
            <span class="fb-required">*</span>
        @endif
    </label>
    <textarea
        class="fb-input fb-textarea {{ $field['cssClass'] ?? '' }}"
        placeholder="{{ $field['placeholder'] ?? 'Enter text...' }}"
        disabled
        rows="3"
    >{{ $field['defaultValue'] ?? '' }}</textarea>
    @if(($field['minCharacters'] ?? '') || ($field['maxCharacters'] ?? ''))
        <span class="fb-hint">
            @if($field['minCharacters'] ?? '')Min: {{ $field['minCharacters'] }}@endif
            @if(($field['minCharacters'] ?? '') && ($field['maxCharacters'] ?? '')) · @endif
            @if($field['maxCharacters'] ?? '')Max: {{ $field['maxCharacters'] }}@endif
        </span>
    @endif
</div>
